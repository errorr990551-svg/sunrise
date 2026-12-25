<?php
/**
 * Receives quote requests from the website forms and emails them to sales.
 *
 * Every valid enquiry is also appended to a private file outside public_html
 * (domains/<domain>/enquiries/YYYY-MM.jsonl), so a lead is not lost if the
 * email is delayed or filtered.
 *
 * Mail goes out through a real mailbox (SMTP) when enquiries/smtp.json exists:
 *   {"user": "noreply@ssnipples.in", "password": "..."}
 * That file lives on the server only; never commit it. Without it, PHP mail() is used.
 */
declare(strict_types=1);

const ENQUIRY_TO   = 'sales@sunrise.industries';
const ENQUIRY_FROM = 'noreply@ssnipples.in'; // must stay on the domain this site is hosted on (SPF)
const MAX_PER_HOUR = 10;                     // per visitor IP

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function clean(mixed $value, int $max, bool $multiline = false): string
{
    if (!is_scalar($value)) {
        return '';
    }
    $text = mb_scrub((string) $value, 'UTF-8');
    if ($multiline) {
        $text = str_replace(["\r\n", "\r"], "\n", $text);
        $text = preg_replace('/[^\P{C}\n\t]/u', '', $text);
    } else {
        // Single-line values can reach mail headers: no line breaks or control characters.
        $text = preg_replace('/[\p{C}\s]+/u', ' ', $text);
    }
    return mb_substr(trim($text ?? ''), 0, $max);
}

/** Sends one message through an authenticated mailbox. Throws RuntimeException on any refusal. */
function smtp_send(array $config, string $to, string $message): void
{
    $fp = @stream_socket_client($config['server'] ?? 'ssl://smtp.hostinger.com:465', $code, $reason, 10);
    if (!$fp) {
        throw new RuntimeException("connect failed: $reason");
    }
    stream_set_timeout($fp, 15);
    $step = function (string $name, ?string $command, int $expected) use ($fp): void {
        if ($command !== null) {
            fwrite($fp, $command . "\r\n");
        }
        do {
            $line = fgets($fp, 1000);
            if ($line === false) {
                throw new RuntimeException("$name: no answer");
            }
        } while (isset($line[3]) && $line[3] === '-');
        if ((int) $line !== $expected) {
            throw new RuntimeException("$name: " . trim($line));
        }
    };
    try {
        $step('greeting', null, 220);
        $step('EHLO', 'EHLO ' . substr(strrchr($config['user'], '@'), 1), 250);
        $step('AUTH', 'AUTH LOGIN', 334);
        $step('AUTH user', base64_encode($config['user']), 334);
        $step('AUTH password', base64_encode($config['password']), 235);
        $step('MAIL FROM', 'MAIL FROM:<' . $config['user'] . '>', 250);
        $step('RCPT TO', 'RCPT TO:<' . $to . '>', 250);
        $step('DATA', 'DATA', 354);
        $step('message', preg_replace('/^\./m', '..', rtrim($message, "\r\n")) . "\r\n.", 250);
        fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Only accept submissions made from this website's own pages.
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$host   = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
if (!$origin || preg_replace('/^www\./', '', $origin) !== preg_replace('/^www\./', '', $host)) {
    respond(403, ['ok' => false, 'error' => 'This request is not allowed.']);
}

$input = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($input)) {
    respond(400, ['ok' => false, 'error' => 'The form could not be read. Please try again.']);
}

// Hidden field that people never see. Bots fill it in, so pretend it worked.
if (clean($input['website'] ?? '', 200) !== '') {
    respond(200, ['ok' => true]);
}

$enquiry = [
    'name'     => clean($input['name'] ?? '', 100),
    'phone'    => clean($input['phone'] ?? '', 40),
    'email'    => clean($input['email'] ?? '', 150),
    'company'  => clean($input['company'] ?? '', 150),
    'product'  => clean($input['product'] ?? '', 200),
    'grade'    => clean($input['grade'] ?? '', 60),
    'size'     => clean($input['size'] ?? '', 100),
    'quantity' => clean($input['quantity'] ?? '', 100),
    'notes'    => clean($input['notes'] ?? '', 4000, true),
    'page'     => clean($input['page'] ?? '', 300),
];

if ($enquiry['name'] === '' || strlen(preg_replace('/\D/', '', $enquiry['phone'])) < 7) {
    respond(422, ['ok' => false, 'error' => 'Please enter your name and a valid phone number.']);
}
if (!filter_var($enquiry['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}

$dir = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/enquiries';
if (!is_dir($dir)) {
    @mkdir($dir, 0700, true);
}

// Simple per-visitor limit so the form cannot be used to flood the inbox.
$ip        = $_SERVER['REMOTE_ADDR'] ?? '';
$limitFile = $dir . '/.limits.json';
if ($ip !== '' && ($fh = @fopen($limitFile, 'c+'))) {
    flock($fh, LOCK_EX);
    $now  = time();
    $hits = json_decode((string) stream_get_contents($fh), true) ?: [];
    $hits = array_filter(array_map(
        fn ($times) => array_values(array_filter((array) $times, fn ($t) => $t > $now - 3600)),
        $hits
    ));
    $key     = hash('sha256', $ip);
    $blocked = count($hits[$key] ?? []) >= MAX_PER_HOUR;
    if (!$blocked) {
        $hits[$key][] = $now;
    }
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    fclose($fh);
    @chmod($limitFile, 0600);
    if ($blocked) {
        respond(429, ['ok' => false, 'error' => 'Too many requests. Please call or WhatsApp us instead.']);
    }
}

$received = (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A') . ' IST';
$labels   = [
    'name' => 'Name', 'phone' => 'Phone / WhatsApp', 'email' => 'Email', 'company' => 'Company / Location',
    'product' => 'Product', 'grade' => 'Grade', 'size' => 'Size', 'quantity' => 'Quantity',
];
$lines = ['New quote request from the website', ''];
foreach ($labels as $field => $label) {
    $lines[] = $label . ': ' . ($enquiry[$field] !== '' ? $enquiry[$field] : '-');
}
array_push($lines, '', 'Requirement details:', $enquiry['notes'] !== '' ? $enquiry['notes'] : '-', '');
array_push($lines, 'Page: ' . $enquiry['page'], 'Received: ' . $received, '', 'Reply to this email to answer the customer directly.');

$subject = 'Quote request: ' . ($enquiry['product'] !== '' ? $enquiry['product'] : 'Website') . ' - ' . $enquiry['name'];
$smtp = json_decode((string) @file_get_contents($dir . '/smtp.json'), true);
$from = $smtp['user'] ?? ENQUIRY_FROM;

$encodedSubject = mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n");
$body           = chunk_split(base64_encode(implode("\r\n", $lines)));
$headers        = [
    'From'                      => 'Sunrise Industries Website <' . $from . '>',
    'Reply-To'                  => $enquiry['email'],
    'MIME-Version'              => '1.0',
    'Content-Type'              => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

if ($smtp) {
    $headers = [
        'Date'       => date(DATE_RFC2822),
        'Message-ID' => '<' . bin2hex(random_bytes(16)) . strrchr($from, '@') . '>',
        'To'         => ENQUIRY_TO,
        'Subject'    => $encodedSubject,
    ] + $headers;
    $head = implode("\r\n", array_map(fn ($name, $value) => "$name: $value", array_keys($headers), $headers));
    try {
        smtp_send($smtp, ENQUIRY_TO, $head . "\r\n\r\n" . $body);
        $sent = true;
    } catch (RuntimeException $e) {
        error_log('enquiry.php: SMTP ' . $e->getMessage());
        $sent = false;
    }
} else {
    $sent = mail(ENQUIRY_TO, $encodedSubject, $body, $headers, '-f' . $from);
}

$file   = $dir . '/' . gmdate('Y-m') . '.jsonl';
$record = json_encode(['received' => $received, 'emailed' => $sent] + $enquiry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
if (@file_put_contents($file, $record . "\n", FILE_APPEND | LOCK_EX) === false) {
    error_log('enquiry.php: could not write the backup copy');
} else {
    @chmod($file, 0600);
}

if (!$sent) {
    error_log('enquiry.php: the enquiry was saved but not emailed');
    respond(502, ['ok' => false, 'error' => 'We could not send your request. Please call or WhatsApp +91 62641 31446.']);
}

respond(200, ['ok' => true]);
