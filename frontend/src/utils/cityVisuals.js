// Picks an icon and a background picture that match the subject of a card, not its position.
const WATER = 'water-treatment-clarifier';
const CHEMICAL = 'chemical-process-line';
const FOOD = 'food-beverage-cip-skid';
const PHARMA = 'pharma-clean-utilities';
const ENERGY = 'oil-gas-energy-plant';
const PORT = 'marine-port-piping';
const WORKSHOP = 'cnc-machinist-workshop';
const TURNING = 'cnc-turning-ss-nipple';
const BENCH = 'hero-ss-nipples-workshop';
const FITTINGS = 'ss-pipe-fittings-range';
const CARTON = 'counted-carton';
const RANGE = 'nipple-range';
const HEAVY = 'schedule-40-80-160';
const LONG = 'products/ss-long-nipple';
const CUSTOM = 'custom-cnc-nipples';

// First rule that matches the industry name wins. Pictures are in order of preference.
const industries = [
  [/\b(?:hardware|dealer|stockist|wholesale|distribut|trade\b|traders|merchant|supply\b)/i, '📦', [CARTON, RANGE, FITTINGS]],
  [/\b(?:effluent|cetp|zld|water|stps?\b|desalin|ro\b|dam |canal|irrigation)/i, '💧', [WATER, CHEMICAL]],
  [/\b(?:edible)/i, '🌾', [FOOD, LONG, HEAVY]],
  [/\b(?:poultry|egg)/i, '🥚', [WATER, FOOD]],
  [/\b(?:data cent|it campus|it park|it tower|super corridor|tech park|electronics)/i, '🖥️', [FITTINGS, RANGE, WORKSHOP]],
  [/\b(?:hospital|medical|health|diagnost|laborator|university|campus|institut)/i, '🏥', [PHARMA, FITTINGS, RANGE]],
  [/\b(?:pharma|drug|biotech|life-science|api\b)/i, '💊', [PHARMA, CHEMICAL]],
  [/\b(?:seafood|shrimp|fish|hatcher|aqua|ice plant)/i, '🐟', [FOOD, PORT, WATER]],
  [/\b(?:port\b|ports\b|panambur|marine|ship|dock|terminal|salt pan)/i, '⚓', [PORT, ENERGY]],
  [/\b(?:refinery|refineries|petro|gas\b|gas-)/i, '🛢️', [ENERGY, CHEMICAL]],
  [/\b(?:truck|trailer|tipper|fleet|bowser|tanker|vehicle|auto\b|auto-|automotive|carmaker|tractor|wheeler)/i, '🚗', [WORKSHOP, TURNING, CUSTOM]],
  [/\b(?:rail|wagon|locomotive)/i, '🚆', [WORKSHOP, CUSTOM, TURNING]],
  [/\b(?:aerospace|airport|mro)/i, '✈️', [TURNING, CUSTOM, WORKSHOP]],
  [/\b(?:defence|ordnance|naval)/i, '🛡️', [CUSTOM, TURNING, WORKSHOP]],
  [/\b(?:jute|textile|spinning|loom|powerloom|knit|garment|dyeing|dyes|towel|cotton|gin|carpet|printing)/i, '🧵', [CHEMICAL, LONG, HEAVY]],
  [/\b(?:solar|wind|renewable)/i, '☀️', [FITTINGS, WATER, ENERGY]],
  [/\b(?:power|thermal|boiler|ash-hand|fgd)/i, '⚡', [ENERGY, HEAVY, LONG]],
  [/\b(?:mine|mining|coal|crush|quarr|wash plant|benefici|granite|marble|stone|rig)/i, '⛏️', [HEAVY, FITTINGS, LONG]],
  [/\b(?:sugar|jaggery|distill)/i, '🍬', [FOOD, LONG, HEAVY]],
  [/\b(?:cold)/i, '❄️', [FOOD, FITTINGS, LONG]],
  [/\b(?:logistics|warehous|depot)/i, '🚚', [FITTINGS, CARTON]],
  [/\b(?:hotel|lodge|resort|kitchen|catering|restaurant|canteen|pilgrim|hospitality)/i, '🏨', [FOOD, FITTINGS, RANGE]],
  [/\b(?:food|dairy|brew|beverage|winer|rice|oil\b|oilseed|flour|tea|mango|pulp|spice|turmeric|chilli|cashew|agro|pulse|dal|maize|soy|starch|sago|coconut|tomato|tobacco|fmcg|namkeen|grain)/i, '🌾', [FOOD, LONG, HEAVY]],
  [/\b(?:fertilis|ammonia|chemical|paper|tanner|alumina|leather|plastic|solvent|heavy water|viscose|dye)/i, '⚗️', [CHEMICAL, ENERGY, WATER]],
  [/\b(?:mep|tower|building|builder|plumb|apartment|high-rise|township|infrastructure|commercial|contractor|epc\b)/i, '🏗️', [FITTINGS, RANGE, LONG]],
  [/\b(?:steel|iron|alloy|smelter|foundr|forg|casting|cement|kiln|metal|galvan|rolling)/i, '🔥', [HEAVY, LONG, WORKSHOP]],
  [/\b(?:pump|valve|hydraul|pneumat|compressor|instrument)/i, '⚙️', [CUSTOM, TURNING, BENCH]]
];
const FALLBACK = ['🏭', [WORKSHOP, TURNING, BENCH, CUSTOM]];

export function industryCards(list) {
  const used = new Set();
  return list.map((industry) => {
    const rule = industries.find(([words]) => words.test(industry.name));
    const [icon, images] = rule ? rule.slice(1) : FALLBACK;
    // Avoid the same picture twice on one page while another suitable one is left
    const image = [...images, FITTINGS, RANGE, BENCH, WORKSHOP, LONG].find((name) => !used.has(name)) || images[0];
    used.add(image);
    return { ...industry, icon, image: `/assets/images/${image}.webp` };
  });
}

const conditions = [
  [/\b(?:salt|chloride|coast|sea\b)/i, '🌊'],
  [/\b(?:cyclone|storm)/i, '🌀'],
  [/\b(?:flood|waterlog|lanes in heavy rain)/i, '🌊'],
  [/\b(?:monsoon|rain|humid|damp)/i, '🌧️'],
  [/\b(?:ammonia|chemical|caustic|acid|solvent|dye-house|effluent plant|compatib)/i, '⚗️'],
  [/\b(?:dust|sand|slurry|slurries|lint|husk|abras)/i, '💨'],
  [/\b(?:boiler|steam|thermal cycl|heat cycles|jacket|furnace|foundry heat|forge)/i, '♨️'],
  [/\b(?:heat|summer|hot\b)/i, '☀️'],
  [/\b(?:fog|cold|winter)/i, '❄️'],
  [/\b(?:scarc|scale|water\b|wash-down|wet work|cleaning|hygien|sanit|stain)/i, '💧'],
  [/\b(?:vibrat|crevice|mixed.metal|condensate|leak|joint|hidden)/i, '🔧'],
  [/\b(?:haul|supply|logistic|source|route|highway|near neighbour|border|close to|overlap|hub)/i, '🚚'],
  [/\b(?:audit|paperwork|document|revision|drawing|specification|vendor|discipline)/i, '📋'],
  [/\b(?:deadline|calendar|shutdown|season|peak|rush|schedule|commission|short.notice|lead time|urgent|breakdown|event|crop|harvest)/i, '📅'],
  [/\b(?:price|dealer|trade|market|variety|low volume)/i, '📦']
];
export const conditionIcon = (title) => (conditions.find(([words]) => words.test(title)) || [null, '⚙️'])[1];
