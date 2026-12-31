import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import Img from '../components/Img';
import { imageAlt } from '../data/imageAlts';
import FaqAccordion from '../components/FaqAccordion';
import QuoteSection from '../components/QuoteSection';
import ReferenceTables from '../components/ReferenceTables';
import Seo from '../components/Seo';
import { samplingTable } from '../data/bulkTables';
import { faqSchema } from '../seo/schema';

const crumbs = [{ name: 'Bulk Orders', path: '/bulk-orders' }];

const orderFields = {
  id: 'purchase-order-chart',
  wrap: true,
  title: 'What to Write on a Bulk Purchase Order',
  caption: 'Nine details that stop most questions, delays and rejections.',
  columns: ['Detail', 'Good example', 'What goes wrong without it'],
  rows: [
    ['Type', 'Barrel nipple, threaded both ends', '"Nipple" alone can mean hex, close, hose or lube nipple'],
    ['Size', '1" NB (33.4 mm outside)', 'Nominal and outside sizes get mixed up'],
    ['Length', '100 mm overall, end to end', 'Parts arrive cut to thread-to-thread length'],
    ['Thread', 'BSPT to ISO 7-1, both ends', '"BSP" does not say taper or parallel'],
    ['Material', 'SS 316L, ASTM A312 pipe', '"SS" can be read as a cheaper grade'],
    ['Wall', 'Schedule 80', 'Schedule 40 is supplied by habit'],
    ['Quantity', '500 pcs in 5 lots of 100', 'All goods land on one day'],
    ['Certificate', 'EN 10204 type 3.1, by heat', 'Papers cannot be made after the metal is mixed'],
    ['Packing', 'Threads capped, one size per box, labelled', 'Damaged threads and mixed bins']
  ],
  note: 'Add the delivery address, GSTIN and required date to the same page.'
};

const certificates = {
  id: 'certificate-chart',
  wrap: true,
  title: 'EN 10204 Certificate Types',
  caption: 'Name the type in your order. "With test certificate" is not specific enough.',
  columns: ['Type', 'What it is', 'Who signs it', 'Typical use'],
  rows: [
    ['2.1', 'Statement that goods match the order, without test results', 'Manufacturer', 'General hardware'],
    ['2.2', 'Test report with results that are not from your exact lot', 'Manufacturer', 'Non-critical lines'],
    ['3.1', 'Inspection certificate with results for the lot supplied', "Manufacturer's inspector, independent of production", 'Process, pharma and power work'],
    ['3.2', 'As 3.1, and also confirmed by an outside inspector', "Manufacturer's inspector and the buyer's or an official inspector", 'High-risk or statutory jobs']
  ],
  note: 'For 3.1, the heat number on the paper must match the mark on the part or its label. Ask before production begins, because marking cannot be proved later.'
};

const gstTable = {
  id: 'hsn-gst-chart',
  wrap: true,
  title: 'Usual HSN Headings and GST',
  caption: 'For planning only. The rate and code that apply are the ones on the tax invoice.',
  columns: ['Goods', 'Usual HSN heading', 'Usual GST'],
  rows: [
    ['SS and MS nipples, couplings, flanges', '7307', '18%'],
    ['Brass nipples and pipe fittings', '7412', '18%'],
    ['Welded steel tubes', '7306', '18%'],
    ['Seamless steel tubes', '7304', '18%'],
    ['SS sheet, plate and coil', '7219 (600 mm and wider) or 7220', '18%']
  ],
  note: 'Machined parts take the code of the finished article, so check each one with your accountant.'
};

const steps = [
  ['Send one list', 'Put every size on one sheet with quantity and yearly use. A photo of a handwritten list is fine to start.'],
  ['Compare the quote line by line', 'Check grade, wall, thread, weight, packing, freight, tax and how long the rate is valid. The lowest piece rate may leave some of these out.'],
  ['Approve a sample', 'For a new part or a first order, ask for one or two pieces. Try them on your own fitting and keep one as the master.'],
  ['Release the lot', 'Send a written order with the drawing revision and call-off dates. Changes after cutting starts cost both sides.'],
  ['Inspect, then use', 'Check the lot by the sampling table below before the goods go into your bins.']
];

const costs = [
  ['Metal weight', 'Pipe, bar or sheet is often the biggest part of the price. A thicker wall and longer length add weight directly.'],
  ['Grade', 'SS 316 carries more nickel and molybdenum than SS 304, so it costs more. Prices of both move with metal markets.'],
  ['Set-ups', 'A lathe earns nothing while it is being changed over. Fewer sizes and longer runs reduce this share.'],
  ['Scrap', 'Large hex nipples turn a lot of bar into chips. A barrel nipple from pipe wastes less.'],
  ['Testing and papers', 'Special tests, heat-wise marking and outside inspection take time. Ask for them where the job needs them.'],
  ['Packing and freight', 'Small urgent parcels cost the most per piece. A planned full load costs the least.']
];

const fitting = [
  'Check that both threads are the same standard. BSP and NPT may start together and still leak.',
  'Clean both threads, then wrap PTFE tape in the direction of the thread. Use a high-temperature paste for steam.',
  'Use anti-seize on stainless threads that you will open again.',
  'Turn by hand first. Then tighten with a spanner on the hex, without forcing a taper thread to the end.',
  'Support long pipe runs, so the nipple does not carry their weight or vibration.',
  'Pressure-test before you close walls, trenches or insulation.',
  'Keep carbon-steel brushes and grinding dust away from stainless.',
  'Store sizes in closed, labelled boxes, off the floor and with the threads capped.'
];

const faqs = [
  { q: 'What is the minimum order quantity?', a: 'It depends on the size, grade and whether the part is stock or made to order. A common SS 304 size can be bought in small numbers, while a special thread needs enough pieces to cover the set-up. Send your list and we will state any minimum line by line.' },
  { q: 'Can I get samples before a bulk order?', a: 'Yes, ask for samples with your enquiry. For custom parts, we suggest a trial piece that you check on your own fitting before the full lot is made.' },
  { q: 'Can one order include nipples, couplings, flanges, tubes and sheets?', a: 'Yes. Put everything on one list. Mark the lines that must arrive together, so that stock items do not wait for machined ones unless you want them to.' },
  { q: 'Can you copy an old nipple?', a: 'Yes. Send the part, or a sketch with the thread, pitch, length, outside size and bore. We measure it and confirm the drawing with you before cutting the lot.' },
  { q: 'Can a large order be delivered in parts?', a: 'Yes. Give the total quantity and the dates or lots you need. The quote can then cover the full quantity with a delivery plan.' },
  { q: 'Do I need an e-way bill?', a: 'Goods worth more than ₹50,000 generally need an e-way bill when they move between states. The limit for movement within one state can differ. Give the correct GSTIN and delivery address, because a mistake there can hold the truck.' },
  { q: 'What should I check when the goods arrive?', a: 'Match the box labels with the order, count one box fully, measure size and length on a sample, try the threads in a gauge or a good fitting, and compare heat numbers with the certificate. Report any problem before the parts are used.' }
];

export default function BulkOrders() {
  return (
    <>
      <Seo
        title="Bulk Orders: SS, MS and Brass Nipples | Sunrise"
        description="How to buy pipe nipples, fittings and machined parts in bulk: purchase order format, certificates, lot sampling, HSN and GST, packing and delivery."
        path="/bulk-orders"
        image="/assets/images/schedule-40-80-160.webp"
        breadcrumbs={crumbs}
        extra={[faqSchema(faqs)]}
      />

      <section className="market-header-section">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="market-title-wrap">
            <span className="tagline-badge">For Plants, OEMs, Contractors and Dealers</span>
            <h1 className="market-page-title">Bulk Order Guide for Nipples, Fittings and Machined Parts</h1>
            <div className="market-title-underline"></div>
            <p className="market-page-desc">
              A good bulk order names the size, thread, grade, wall and certificate for each line. Use this page to write one, compare quotes and check the goods when they arrive.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="charts-title">What Goes on the Order</h2>
          <ReferenceTables tables={[orderFields]} />
          <div className="bulk-split">
            <div className="po-card">
              <h3>Sample enquiry you can copy</h3>
              <ul className="po-lines">
                <li>1. SS 304 hex nipple, 1/2" x 1/2", BSPT both ends: 2,000 pcs</li>
                <li>2. SS 316L barrel nipple, 1" NB x 100 mm overall, Sch 80, NPT both ends: 500 pcs</li>
                <li>3. MS barrel nipple, 3/4" NB x 75 mm, IS 1239 heavy, BSPT, black: 1,000 pcs</li>
                <li>4. Brass close nipple, 1/4", BSPP, 20 mm long: 800 pcs</li>
                <li>Certificate: EN 10204 3.1 for line 2</li>
                <li>Packing: one size per box, threads capped, labelled</li>
                <li>Delivery: half in four weeks, half in eight weeks, to our plant (address and GSTIN below)</li>
              </ul>
            </div>
            <div>
              <h2>How a bulk order runs</h2>
              <ol className="step-list">
                {steps.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2 className="charts-title">What Moves the Price Per Piece</h2>
          <div className="text-photo">
            <div className="guide-grid">
              {costs.map(([title, text]) => (
                <div key={title} className="guide-card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <figure>
              <Img src="/assets/images/schedule-40-80-160.webp" alt={imageAlt('/assets/images/schedule-40-80-160.webp')} />
              <figcaption>Same outside diameter, three walls: Schedule 40, 80 and 160 (3D illustration)</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="charts-title">Certificates, Sampling and Tax</h2>
          <ReferenceTables tables={[certificates, samplingTable, gstTable]} />
          <p className="more-charts">
            How to read the sampling table: for 1,000 nipples, check 80. At AQL 2.5, accept the lot if 5 or fewer fail and reject it if 6 or more fail.
          </p>
        </div>
      </section>

      <section className="section section-light" id="fitting">
        <div className="container">
          <h2 className="charts-title">Fitting and Storage Checklist</h2>
          <div className="text-photo">
            <ul className="tick-list">
              {fitting.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
            <figure>
              <Img src="/assets/images/counted-carton.webp" alt={imageAlt('/assets/images/counted-carton.webp')} />
              <figcaption>One size per box, threads capped (3D illustration)</figcaption>
            </figure>
          </div>
          <p>
            Choosing a type or grade? Start with the <Link to="/product-category/ss-nipples#how-to-choose">SS nipple buying guide</Link>, <Link to="/product-category/ms-nipples#how-to-choose">MS nipple guide</Link> or <Link to="/product-category/brass-nipples#how-to-choose">brass nipple guide</Link>. Buying for one city? See the <Link to="/market-area">areas we supply</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container narrow">
          <h2 className="charts-title">Bulk Order FAQs</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <QuoteSection
        title="Send Your Bulk List"
        text="Paste your sizes and quantities in the form, or send a photo of the list on WhatsApp."
        productName="a bulk order"
      />
    </>
  );
}
