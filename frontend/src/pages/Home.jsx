import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import Img from '../components/Img';
import QuoteSection from '../components/QuoteSection';
import Seo from '../components/Seo';
import { faqSchema, itemListSchema } from '../seo/schema';
import { categoriesData } from '../data/categoriesData';
import { states } from '../data/locations';

const stats = [
  ['2010', 'Year Established', 'Founded in Ahmedabad'],
  ['25+', 'Years Experience', 'Combined industrial expertise'],
  ['10+', 'Production Lines', 'CNC turning and threading'],
  ['5+', 'Export Countries', 'With export packing'],
  ['ISO', '9001:2015', 'Certified quality system']
];

const range = [
  { name: 'SS Hex Nipple', to: '/product/ss-hex-nipple', image: 'ss-hex-nipple', alt: 'SS hex nipple with male thread at both ends and hexagonal centre', text: 'Turned from solid hex bar. A normal spanner fits it, so it suits gauges, valves and panels where a pipe wrench cannot get in.' },
  { name: 'SS Barrel Nipple', to: '/product/ss-barrel-nipple', image: 'ss-barrel-nipple', alt: 'SS barrel nipple threaded at both ends with a plain centre', text: 'Cut from pipe, with a plain length between the threads. Order it by overall length when you need reach through a wall or insulation.' },
  { name: 'SS Close Nipple', to: '/product/ss-close-nipple', image: 'products/ss-close-nipple', alt: 'Two SS close nipples with thread along almost the full length', text: 'Thread covers the whole body, so two fittings sit almost face to face. Buy a few spares, because removing one often damages it.' },
  { name: 'SS Reducing Nipple', to: '/product/ss-reducing-nipple', image: 'products/ss-reducing-nipple', alt: 'Two SS reducing nipples with a cone between a large and a small thread', text: 'A large thread at one end and a smaller one at the other. It steps a line down at a pump or valve with one joint less.' },
  { name: 'SS Hose Nipple', to: '/product/ss-hose-nipple', image: 'ss-hose-nipple', alt: 'SS hose nipple with barbed hose end, hex body and male pipe thread', text: 'Barbs on one side for flexible hose, pipe thread on the other for the fixed line. Match the barb to the hose bore and add a clamp.' },
  { name: 'Long & Custom Nipples', to: '/product/ss-long-nipple', image: 'custom-cnc-nipples', alt: 'Six custom CNC-machined stainless steel nipples', text: 'Lengths up to 1,000 mm, a different thread at each end, or a hex size no catalogue lists. Send a drawing or an old part.' },
  { name: 'MS Nipples', to: '/product-category/ms-nipples', image: 'products/ms-hex-nipple', alt: 'MS hex nipples, one in black finish and one yellow plated', text: 'Black or galvanised mild steel for water, air, steam and fire lines. They cost less than stainless, but damp places shorten their life.' }
];

const materials = [
  ['SS 304', '304', 'Water, steam, plant air, kitchens and indoor wet areas', 'Salt air, brine, hot chlorides and strong acids', 'General utility lines'],
  ['SS 304L', '304', 'The same service as 304, and better for welding', 'The same places as 304', 'Skids and headers that will be welded'],
  ['SS 316', '316', 'Coastal plants, chemical dosing and dye houses', 'Hydrochloric acid, and hot or still seawater', 'Chemical and coastal lines'],
  ['SS 316L', '316', 'The same service as 316, with less risk of rust beside a weld', 'The same places as 316', 'Welded chemical skids and pharma utilities'],
  ['Mild steel', 'ms', 'Fire lines, steam, oil and indoor air lines', 'Corrosive fluids and places that stay damp', 'Large, low-cost pipework'],
  ['Brass', 'brass', 'Town water, low-pressure gas and instruments', 'Ammonia and strong acids', 'Plumbing, regulators and pneumatics']
];

const specs = [
  ['Grades', 'SS 304, 304L, 316 and 316L, mild steel, brass'],
  ['Types', 'Hex, barrel, close, reducing, hose, long, welded and custom'],
  ['Threads', 'BSPT to ISO 7-1 (taper, 55°), BSPP to ISO 228-1 (parallel, 55°), NPT to ASME B1.20.1 (taper, 60°)'],
  ['Wall', 'Schedule 40 and Schedule 80'],
  ['Size', '1/8" to 4" NB. Hex nipples run from 1/8" to 2"'],
  ['Length', 'Standard lengths, or cut to the length you give'],
  ['Made from', 'ASTM A312 seamless or welded pipe, or solid hex bar'],
  ['Finish', 'Pickled and passivated, machined, mirror buffed or electropolished'],
  ['Nipple standards', 'ASTM A733, BS 21, DIN 2982'],
  ['Certificates', 'EN 10204 3.1 certificate, and NABL lab report on request']
];

const orderSteps = [
  { title: 'Send Your List', text: 'Give the type, size, length, thread, grade and quantity for each line. A drawing, an old part or a photo on WhatsApp also works.', icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z' },
  { title: 'Check the Quote', text: 'We reply with price, availability, delivery time and certificate options, usually within hours. Check it line by line against your list.', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z' },
  { title: 'Stock or Machining', text: 'Stock items are picked once you confirm. Custom CNC runs dispatch in 3 to 7 days, and sample batches take 48 to 72 hours.', icon: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z' },
  { title: 'Dispatch', text: 'Threads are capped before packing. Goods go by road across India or in export packing by sea. Your quote confirms the transit time.', icon: 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z' }
];

const checks = [
  ['📐', 'Threads Cut on CNC Lathes', 'We cut threads with single-point carbide tools, not hand dies. Pitch and angle stay consistent through a long run.'],
  ['🔍', 'Go/No-Go Gauges', 'Every production batch is checked with calibrated ring and plug gauges. A good thread starts by hand and stops where it should.'],
  ['🧪', 'Grade Check Before Machining', 'Every lot of SS 304 and SS 316 bar and pipe is tested by spectrometer. The molybdenum reading is what tells 316 from 304.'],
  ['🛡️', 'Pickling and Passivation', 'Acid treatment removes iron left by tools. Without it, that iron can show up later as brown spots on good stainless.'],
  ['⚡', 'Less Risk of Seizing', 'Clean, smooth threads help, but any stainless thread can seize if it is run in dry and fast. Use anti-seize paste and tighten slowly by hand.'],
  ['📦', 'Caps and Cartons', 'Nipples travel with thread caps in moisture-proof cartons. One dent on the first thread is enough to spoil a joint.']
];

const applications = [
  { icon: '💧', title: 'Water & Wastewater', image: 'water-treatment-clarifier', text: 'Pumps, dosing lines, filter skids and RO plants. Choose SS 316 where chlorine or brine is dosed.', tags: ['SS 304 / 316', 'BARREL & HEX', 'BSP'] },
  { icon: '⚗️', title: 'Chemical & Process', image: 'chemical-process-line', text: 'Transfer lines, sampling points and instrument ports. Check the grade against the chemical, its strength and its temperature.', tags: ['SS 316L', 'SCH 80', 'NPT'] },
  { icon: '🥛', title: 'Food, Dairy & Beverage', image: 'food-beverage-cip-skid', text: 'Steam, water, air and wash-down lines around the process. Where food or milk flows, use hygienic unions, because threads trap residue.', tags: ['SS 304', 'UTILITY LINES', 'HOSE NIPPLES'] },
  { icon: '💊', title: 'Pharma Utilities', image: 'pharma-clean-utilities', text: 'Plant water, nitrogen, air and chilled-water lines. Purified water and WFI loops need welded or clamp joints, not threads.', tags: ['SS 316L', 'UTILITY LINES', 'MTC 3.1'] },
  { icon: '⚡', title: 'Oil, Gas & Energy', image: 'oil-gas-energy-plant', text: 'Instrument connections, steam headers, lube-oil skids and fuel lines. Take the wall and thread from the piping drawing.', tags: ['SCH 80', 'NPT', 'MTC 3.1'] },
  { icon: '⚓', title: 'Marine & Port Side', image: 'marine-port-piping', text: 'Dockside and deck lines in salt spray, and skids packed for export. For hot or still seawater, ask your engineer about duplex steel.', tags: ['SS 316', 'SALT AIR', 'EXPORT PACKING'] }
];

const reasons = [
  ['🏭', 'You Deal With the Maker', 'Nipples are made at our Ahmedabad works. There is no trader in between, and each batch can be traced.'],
  ['⚙️', 'Stock and Machining in One Place', 'We hold SS 304, SS 316, brass and MS and run 10+ production lines, so stock and special items can share one order.'],
  ['📄', 'Papers for Your File', 'Ask for an EN 10204 3.1 certificate with the enquiry. Our quality system is certified to ISO 9001:2015.'],
  ['🚚', 'Delivery Across India and Abroad', 'Orders go by road to all Indian states, and we export to 5+ countries with full documents.']
];

const homeFaqs = [
  { q: 'What is an SS nipple?', a: 'A short piece of stainless steel pipe or bar with a male pipe thread at one or both ends. It joins two parts that have female threads, such as a valve and a tee.' },
  { q: 'What is the difference between a hex nipple and a barrel nipple?', a: 'A hex nipple is turned from bar and tightened with a spanner on its hex. A barrel nipple is cut from pipe, has a plain centre and is turned with a pipe wrench. Hex suits tight spaces and barrel suits reach.' },
  { q: 'Should I choose SS 304 or SS 316?', a: 'SS 304 is enough for most water, steam and air lines. Choose SS 316 near the sea and where the line carries salt, chlorine or process chemicals. It costs more, so mark only the lines that need it.' },
  { q: 'Will a BSP nipple fit an NPT port?', a: 'No. It may start by hand, but the thread angles are 55° and 60°, so the joint will leak. Check the port with a pitch gauge, or send us a photo with a size reference.' },
  { q: 'When do I need Schedule 80?', a: 'When the line shakes, runs at high pressure or carries steam. Cutting a thread removes part of the wall, so the thicker pipe leaves more metal at the weakest point.' },
  { q: 'How soon can you dispatch?', a: 'Stock items are picked once you confirm the order. Custom CNC runs dispatch in 3 to 7 days. Transit time is extra and depends on your city, so the quote confirms it.' },
  { q: 'Can you make a size that is not in a catalogue?', a: 'Yes. We machine nipples to a drawing or sample in stainless steel, mild steel, brass and aluminium.' },
  { q: 'Do you supply dealers?', a: 'Yes. Send the sizes that sell fastest in your area with the quantity you buy each month, and ask for dealer pricing.' },
  { q: 'Do you give material test certificates?', a: 'Yes. Ask for an EN 10204 3.1 certificate with your enquiry, because it has to match the batch you receive. A NABL lab report is available on request.' },
  { q: 'Do you export SS nipples?', a: 'Yes, to 5+ countries. Tell us the destination port and the thread used there, because many countries use NPT and others use BSP.' },
  { q: 'Where are you located?', a: '125-41, Small Scale Co Op Ind Estate Ltd, B/H Ajit Mill, Rakhiyal Road, Ahmedabad 380023, Gujarat, India.' }
];

export default function Home() {
  return (
    <>
      <Seo
        title="SS Nipple Manufacturer in Ahmedabad | Sunrise Industries"
        description="SS nipple manufacturer in Ahmedabad since 2010. Hex, barrel, close, reducing and hose nipples in SS 304 and 316, BSP and NPT. Get a quote today."
        path="/"
        extra={[
          itemListSchema('Product categories', categoriesData.map((category) => ({ name: category.name, path: category.url }))),
          faqSchema(homeFaqs)
        ]}
      />
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tagline">
              <p>Made and stocked in Ahmedabad since 2010</p>
            </div>
            <h1>SS Nipple Manufacturer and Exporter in Ahmedabad, India</h1>
            <p className="hero-subhead">
              Hex, barrel, close, reducing and hose nipples in SS 304 and SS 316, plus MS and brass. Standard sizes from stock, special sizes machined to your drawing.
            </p>
            <p className="hero-desc">
              A nipple costs little, but the wrong one can stop a line. The usual causes are a thread that does not match, a grade that corrodes, or a length that leaves no room for a spanner. We help plants, contractors, OEMs and dealers across India order the right one the first time.
            </p>

            <div className="hero-actions">
              <a href="#quote-form" className="btn btn-primary btn-lg">
                Get a Nipple Quote <span className="btn-arrow">&rarr;</span>
              </a>{' '}
              <Link to="/bulk-orders" className="btn btn-outline-white btn-lg">
                Bulk Order Guide &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container">
          <h2 className="trust-title">Established 2010. ISO 9001:2015 Certified. Exporting to 5+ Countries.</h2>
          <div className="stats-grid">
            {stats.map(([number, label, sublabel]) => (
              <div className="stat-card" key={label}>
                <div className="stat-number">{number}</div>
                <div className="stat-label">{label}</div>
                <div className="stat-sublabel">{sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="what-is-nipple">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">The Basics</span>
            <h2>What Is an SS Nipple?</h2>
            <p className="section-subhead">A short threaded pipe that joins two female fittings</p>
          </div>

          <div className="fundamentals-two-col">
            <div className="fundamentals-text">
              <p>
                A stainless steel nipple has a male thread at one or both ends. It connects valves, couplings, elbows, tees, pumps and tanks. A plant can have hundreds of them on water, steam, air, dosing and gauge lines.
              </p>
              <p style={{ marginTop: '1.25rem' }}>
                The nipple is often the weakest part of the line. Cutting the thread removes some of the wall, and the joint is where moisture collects. Stainless steel slows rust at that point, so the joint lasts longer than one in plain steel. It also keeps rust out of the water or air going through it.
              </p>
              <p style={{ marginTop: '1.25rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                Nipples are our main product. We stock the common sizes and machine the unusual ones in our own CNC shop, so one order can hold both.
              </p>
            </div>

            <div className="fundamentals-photo-card">
              <Img
                src="/assets/images/ss-pipe-fittings-range.webp"
                alt="Stainless steel pipe fittings, including nipples and couplings"
              />
              <span className="photo-caption-badge">SS Nipple Range</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light" id="nipple-range">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="tagline-badge">Product Range</span>
              <h2>Every Type of SS Nipple, From One Manufacturer</h2>
              <p className="section-subhead" style={{ margin: 0 }}>Choose by how the joint is built, then by size</p>
            </div>
            <div>
              <Link to="/products" className="btn btn-outline">
                View All Products &rarr;
              </Link>
            </div>
          </div>

          <div className="cards-grid range-grid">
            {range.map(({ name, to, image, alt, text }) => (
              <div className="feature-card" key={name}>
                <div className="product-thumb-wrap">
                  <Img src={`/assets/images/${image}.webp`} alt={alt} />
                </div>
                <h3 className="feature-card-title">{name}</h3>
                <p className="feature-card-desc">{text}</p>
                <Link to={to} className="feature-card-btn" aria-label={`View ${name}`}>View {to.includes('category') ? 'Category' : 'Product'} &rarr;</Link>
              </div>
            ))}
          </div>

          <p className="more-charts">
            Not sure which one? <Link to="/product-category/ss-nipples#choose-by-job">Find the nipple for your job</Link>. For plumbing and gas, see <Link to="/product-category/brass-nipples">brass nipples</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="metallurgy-guide">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Material Guide</span>
            <h2>SS 304, SS 316, Mild Steel or Brass: Which One?</h2>
            <p className="section-subhead">Start with what touches the nipple, inside and outside</p>
          </div>

          <div className="metallurgy-center-wrap">
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Material guide">
              <table className="metallurgy-table-center stack-table">
                <thead>
                  <tr>
                    <th scope="col">Material</th>
                    <th scope="col">Good For</th>
                    <th scope="col">Keep It Away From</th>
                    <th scope="col">Typical Order</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map(([name, badge, good, avoid, typical]) => (
                    <tr key={name}>
                      <th scope="row"><span className={`badge badge-${badge}`}>{name}</span></th>
                      <td data-label="Good for">{good}</td>
                      <td data-label="Keep it away from">{avoid}</td>
                      <td data-label="Typical order">{typical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p style={{ marginTop: '1.75rem', color: 'var(--text-muted)', textAlign: 'center', fontSize: '1rem' }}>
              Compare the cost of a shutdown, not only the price of the nipple. On a line that is hard to reach, one avoided repair can cover the difference between 304 and 316.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" id="specifications">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Technical Data</span>
            <h2>SS Nipple Specifications</h2>
            <p className="section-subhead">What you can order from us</p>
          </div>

          <div className="specs-split-grid">
            <div>
              <div style={{ overflowX: 'auto' }}>
                <table className="specs-table-bordered">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: '32%' }}>Detail</th>
                      <th scope="col">What We Offer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specs.map(([name, value]) => (
                      <tr key={name}>
                        <td><strong>{name}</strong></td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: '1.25rem' }}>
                For outside diameter, wall and weight, see the <Link to="/product-category/ss-nipples#size-chart">SS nipple size and weight chart</Link>. For threads per inch, see the <Link to="/product-category/ss-nipples#thread-chart">BSP and NPT thread chart</Link>.
              </p>
            </div>

            <div className="specs-photos-stack">
              <div className="specs-photo-card">
                <Img src="/assets/images/ss-nipples-304-316-bsp-npt.webp" alt="SS 304 and 316 nipples in BSP and NPT threads" />
                <h3>Stock Sizes, 1/8" to 4"</h3>
                <p>SS 304 and SS 316, marked with grade and thread.</p>
              </div>

              <div className="specs-photo-card">
                <Img src="/assets/images/custom-cnc-nipples.webp" alt="Custom CNC-machined stainless steel nipples" />
                <h3>Heavy Wall and Specials</h3>
                <p>Schedule 80, mixed threads and special hex sizes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how-to-order">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">How to Order</span>
            <h2>From Your List to Dispatch in Four Steps</h2>
            <p className="section-subhead">A complete list gets a firm price. A vague one gets questions.</p>
          </div>

          <div className="iota-steps-flow">
            {orderSteps.map(({ title, text, icon }, index) => (
              <div className="iota-step-card" key={title}>
                <div className="iota-step-top">
                  <span className="iota-step-num">0{index + 1}</span>
                  <div className="iota-step-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="iota-step-title">{title}</h3>
                <p className="iota-step-desc">{text}</p>
                {index < orderSteps.length - 1 && <div className="iota-step-connector" aria-hidden="true">&rarr;</div>}
              </div>
            ))}
          </div>

          <p className="more-charts">
            Buying many sizes? The <Link to="/bulk-orders">bulk order guide</Link> has a sample list to copy, certificate types and a table for checking large lots.
          </p>
        </div>
      </section>

      <section className="section section-light" id="best-practices">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Quality Checks</span>
            <h2>What We Check Before a Nipple Leaves the Works</h2>
            <p className="section-subhead">Six steps, and the fault each one prevents</p>
          </div>

          <div className="best-practices-grid">
            {checks.map(([icon, title, text]) => (
              <div className="best-practice-card" key={title}>
                <div className="bp-icon-badge" aria-hidden="true">{icon}</div>
                <h3 className="best-practice-title">{title}</h3>
                <p className="best-practice-desc">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="custom-fabrication">
        <div className="container">
          <div className="custom-fab-grid">
            <div className="custom-fab-photo">
              <Img
                src="/assets/images/cnc-turning-ss-nipple.webp"
                alt="CNC lathe turning a stainless steel nipple"
              />
            </div>

            <div className="custom-fab-content">
              <span className="tagline-badge">Custom Nipples</span>
              <h2>Can't Find Your Size? We Machine It</h2>
              <p>
                Our CNC shop works from a drawing, a sketch or a worn sample. The same works picks the metal, cuts the thread and checks the part, from the first prototype to a full production run.
              </p>

              <div className="custom-fab-list">
                <div className="custom-fab-item">
                  <span className="custom-fab-bullet">&bull;</span>
                  <span><strong>Mixed threads:</strong> BSPT at one end and NPT at the other, to join an imported machine to Indian pipework.</span>
                </div>
                <div className="custom-fab-item">
                  <span className="custom-fab-bullet">&bull;</span>
                  <span><strong>Long nipples:</strong> up to 1,000 mm, for thick walls, tanks and boiler headers.</span>
                </div>
                <div className="custom-fab-item">
                  <span className="custom-fab-bullet">&bull;</span>
                  <span><strong>Special hex:</strong> a size across flats that suits your spanner or a recessed panel.</span>
                </div>
                <div className="custom-fab-item">
                  <span className="custom-fab-bullet">&bull;</span>
                  <span><strong>Sample first:</strong> try a few pieces on your own fitting before you release the full lot.</span>
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <a href="#quote-form" className="btn btn-primary btn-lg">
                  Request a Custom Nipple Quote &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light" id="applications">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Applications</span>
            <h2>Where SS Nipples Are Used</h2>
            <p className="section-subhead">And what to watch for in each industry</p>
          </div>

          <div className="agri-apps-grid">
            {applications.map(({ icon, title, image, text, tags }) => (
              <div
                key={title}
                className="agri-app-card"
                style={{ backgroundImage: `url('/assets/images/${image}.webp')` }}
              >
                <div className="agri-app-content">
                  <span className="agri-app-icon" aria-hidden="true">{icon}</span>
                  <h3 className="agri-app-title">{title}</h3>
                  <p className="agri-app-desc">{text}</p>
                  <div className="agri-app-pills">
                    {tags.map((tag) => <span className="agri-app-pill" key={tag}>{tag}{' '}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="complementary-products">
        <div className="container">
          <div className="complementary-grid">
            <div>
              <span className="tagline-badge">Order Together</span>
              <h2>Couplings, Flanges, Tubes and Sheets on the Same Order</h2>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                A joint needs more than a nipple. One list for all of it means one order, one delivery plan and fewer thread mix-ups on site.
              </p>
              <ul className="tick-list" style={{ margin: '1rem 0 1.5rem' }}>
                <li><Link to="/product-category/ss-couplings">SS couplings and sockets</Link>: full, half and reducing couplings</li>
                <li><Link to="/product-category/ss-flanges">SS flanges</Link>: slip-on, blind, weld neck and threaded</li>
                <li>Investment-cast fittings: SS elbows, tees, unions and crosses</li>
                <li><Link to="/product-category/ss-ms-tubes">Pipes and tubes</Link>: seamless, welded and EFW</li>
                <li><Link to="/product-category/ss-sheets-circles">Sheets, plates and circles</Link>: also coils, flats and round bars</li>
                <li><Link to="/product-category/brass-parts">Brass parts</Link> and <Link to="/product-category/cnc-machining-services">CNC-machined parts</Link> to your drawing</li>
              </ul>
            </div>

            <div className="complementary-photo-card">
              <Img
                src="/assets/images/ss-pipe-fittings-range.webp"
                alt="Stainless steel pipe fittings and nipples"
              />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>83 Products in 10 Categories</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Each page lists sizes, standards and a sample order line.
              </p>
              <Link to="/products" className="btn btn-primary" style={{ width: '100%' }}>
                View All Products &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light" id="why-choose-us">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Why Choose Us</span>
            <h2>Why Buyers Across India Order From Sunrise</h2>
          </div>

          <div className="why-choose-iota-grid">
            <div className="why-choose-photo-side">
              <Img
                src="/assets/images/cnc-machinist-workshop.webp"
                alt="Machinist operating a CNC machine"
              />
              <div className="why-choose-badge-overlay">
                <strong>Sunrise Industries, Ahmedabad</strong>
                <span>ISO 9001:2015 certified works with in-house CNC machining</span>
              </div>
            </div>

            <div className="why-choose-flow-side">
              {reasons.map(([icon, title, text]) => (
                <div className="why-flow-item" key={title}>
                  <div className="why-flow-icon" aria-hidden="true">{icon}</div>
                  <div className="why-flow-text">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div className="section-header text-center">
            <span className="tagline-badge">FAQs</span>
            <h2>SS Nipple Questions From Buyers</h2>
          </div>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>SS Nipples Supplied Across India</h2>
            <p className="section-subhead">State pages with local grade and thread advice, plus every city we cover</p>
          </div>
          <ul className="link-list link-list-center">
            {states.map((state) => <li key={state.slug}><Link to={`/${state.slug}`}>SS nipples in {state.name}</Link></li>)}
            <li><Link to="/market-area">All cities we supply</Link></li>
          </ul>
        </div>
      </section>

      <QuoteSection
        title="Need SS Nipples? Send Your Size List."
        text="Give the type, size, thread, grade and quantity. Add your delivery city and we can include freight in the quote."
        productName="SS Nipples"
      />
    </>
  );
}
