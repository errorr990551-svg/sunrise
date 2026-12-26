// Page-specific buying content for the 10 category pages.
// jobs: job finder table; a cell given as an array of product slugs becomes links.
// headings: optional replacements for the standard section headings.
// compare / extra: comparison tables. enquiry: sample bulk enquiry. price: what moves the price.
// problems: [what you see, usual cause, what to do]. arrival: checks on delivery. faqs: added to the category FAQs.
import { DENSITY } from './bulkTables';

export const problemColumns = ['What you see', 'Usual cause', 'What to do'];

// Standard wire gauge in mm, as used on many Indian sheet enquiries
const SWG = [[10, 3.25], [12, 2.64], [14, 2.03], [16, 1.63], [18, 1.22], [20, 0.91], [22, 0.71], [24, 0.56]];

export const categoryDetails = {
  'ss-nipples': {
    intro: 'Four things fix an SS nipple: the job, the thread, the grade and the wall. Find your job in the table, then open the product page for sizes and weights. Pipe nipples follow ASTM A733, with ASME B1.20.1 or ISO 7-1 threads checked by Go/No-Go gauges. An MTC 3.1 is supplied on request.',
    jobs: {
      columns: ['Your job', 'Type to order', 'Grade and wall', 'Why it fits'],
      rows: [
        ['Pressure gauge or sensor on a larger port', ['ss-hex-reducing-nipple'], 'SS 316, machined from bar', 'Steps down in one piece, so there is one less joint to leak than with a bush.'],
        ['Valves set close together on a manifold', ['ss-close-nipple'], 'Sch 80', 'Thread covers the whole body, so extra wall is worth paying for.'],
        ['Steam and hot condensate', ['ss-barrel-nipple', 'ss-threaded-pipe-nipple'], 'SS 304, Sch 80', 'Heating and cooling work the thread roots every day.'],
        ['RO plant, brine and dosing skids', ['ss-316-nipple'], 'SS 316L', 'Chlorides pit SS 304. High-pressure seawater may need duplex steel, so ask your engineer.'],
        ['Utility lines in a food or dairy plant', ['ss-304-nipple'], 'SS 304, Sch 40', 'Good for water, air and steam. Keep threads off product lines, because they trap residue.'],
        ['Rubber or PVC hose to a ring main', ['ss-hose-nipple'], 'SS 304', 'The barbs grip the hose and a clamp holds it.'],
        ['Outlet on a tank or header', ['ss-welded-nipple'], '304L or 316L, same as the tank', 'One end is welded in. The other end stays threaded for a valve.'],
        ['Line passing through insulation or a wall', ['ss-long-nipple'], 'Sch 40, or Sch 80 if unsupported', 'Brings the joint out to where a fitter can reach it.'],
        ['Skid or compressor built in the USA', ['ss-npt-nipple'], 'As the piping drawing says', 'The ports are cut at 60°. A BSP nipple will start and then leak.'],
        ['Indian or European pump and valve ports', ['ss-bsp-nipple'], 'By pressure and fluid', 'Taper threads seal on the thread. Parallel ones need a washer or O-ring.']
      ]
    },
    compare: {
      title: 'SS Nipple Types Compared',
      columns: ['Type', 'Made from', 'How it is gripped', 'What you pay for', 'Limit to know'],
      rows: [
        [['ss-barrel-nipple'], 'Pipe', 'Pipe wrench on the plain centre', 'Pipe weight and length', 'Needs space for its plain section'],
        [['ss-hex-nipple'], 'Solid hex bar', 'Spanner', 'Bar size and turning time', 'Bore can be smaller than pipe bore'],
        [['ss-close-nipple'], 'Pipe', 'Nipple holder', 'Threading, more than metal', 'A wrench ruins the thread'],
        [['ss-reducing-nipple'], 'Pipe or bar', 'Pipe wrench on the larger body', 'The larger end', 'Suits a step of one or two sizes'],
        [['ss-hex-reducing-nipple'], 'Solid hex bar', 'Spanner', 'Hex size of the larger end', 'The smaller bore sets the flow'],
        [['ss-threaded-pipe-nipple'], 'Pipe, cut to length', 'Pipe wrench', 'Schedule and length', 'Sch 10 wall is too thin for a standard taper thread'],
        [['ss-long-nipple'], 'Pipe', 'Pipe wrench close to the joint', 'Metres of pipe', 'Can bend or shake if not supported'],
        [['ss-hose-nipple'], 'Round or hex bar', 'Spanner on the hex', 'Machining of the barbs', 'Hose and clamp usually set the pressure limit'],
        [['ss-welded-nipple'], 'Pipe', 'Held by the weld', 'End preparation and one thread', 'Cover the thread against spatter']
      ],
      note: 'SS 304, SS 316, BSP and NPT are choices of metal and thread. Any type in this table can be ordered in them.'
    },
    enquiry: [
      'SS 304 barrel nipple, 1/2" x 75 mm, Sch 40, BSPT both ends: 1,000 pcs',
      'SS 304 barrel nipple, 1" x 100 mm, Sch 40, BSPT both ends: 600 pcs',
      'SS 316 hex nipple, 1/2" x 1/2", NPT both ends: 800 pcs',
      'SS 316L pipe nipple, 2" x 150 mm, Sch 80, one end BSPT, one end bevelled: 120 pcs',
      'All lines: EN 10204 3.1 certificate, delivery in two lots to Pune'
    ],
    price: [
      'Wall: a 1" Sch 80 nipple weighs about 29% more than a Sch 40 one of the same length.',
      'Ends: BSP on one side and NPT on the other needs two threading set-ups.',
      'Pipe: seamless usually costs more than welded. Ask which one each quote is based on.',
      'Extras: polishing, a heat number on every piece and outside inspection all add work. Ask for them only on the lines that need them.'
    ],
    problems: [
      ['The joint weeps although it is tight', 'A BSP nipple in an NPT port, or the reverse', 'Check both parts with a pitch gauge. More tape only hides the mismatch.'],
      ['A crack at the first thread', 'Thin wall on a shaking line', 'Move to Sch 80 and clamp the pipe near the joint.'],
      ['Brown pits beside the thread on SS 304', 'Chlorides, or steel dust left by tools', 'Clean it and look again in a month. If pits return, change to SS 316.'],
      ['The nipple turns and never gets tight', 'A worn female port, or a parallel thread without its washer', 'Gauge the port before you reject the nipple.'],
      ['The female fitting splits', 'Taper thread driven in too far', 'Count the turns after hand-tight. One to three is usual, depending on size.']
    ],
    arrival: [
      'Put a ring gauge on samples from every size. A taper thread is judged by how far the gauge travels, not by feel.',
      'Match the grade and heat number on the part with the certificate.',
      'Keep SS 304 and SS 316 in separate bins from the first minute. They look the same and a magnet cannot sort them. A molybdenum spot test or a PMI gun can.',
      'Look through the bore for swarf before parts go to the store.'
    ],
    faqs: [
      { q: 'Can Schedule 10 pipe be threaded for nipples?', a: 'Not with a standard taper thread. The wall of Schedule 5S and 10S pipe is too thin once the thread is cut. Use Schedule 40 or heavier for threaded ends, and keep Schedule 10 for plain ends that will be welded.' },
      { q: 'Should a bulk order be seamless or welded?', a: 'Welded pipe suits most water, air and low-pressure steam lines. Seamless is often named for high pressure, high temperature or vibration. Some project specifications allow only one of them, so check before you compare prices.' },
      { q: 'Can I fit an SS nipple in a GI line?', a: 'Yes. A small stainless part in a large galvanised line causes little trouble in air or clean water. In salty or very conductive water the zinc beside it is used up faster, so fit an insulating union there.' }
    ]
  },

  'ms-nipples': {
    intro: 'Mild steel gives the lowest cost per joint on water, air, steam and fire lines. Finish and pipe class decide how long that joint lasts. These nipples are made from IS 1239 and ASTM A53 or A106 pipe, in black or galvanised (GI) finish.',
    jobs: {
      columns: ['Your line', 'Type to order', 'Finish and class', 'Why it fits'],
      rows: [
        ['Fire hydrant and sprinkler lines', ['ms-barrel-nipple', 'ms-close-nipple'], 'GI or painted black, class as per the contract', 'The nipple must be at least as thick as the pipe on the approved drawing.'],
        ['Boiler house steam and condensate', ['ms-barrel-nipple'], 'Black, medium or heavy class', 'IS 1239 advises against light tube for steam.'],
        ['Compressed air ring main', ['ms-barrel-nipple'], 'GI', 'Air lines collect water. Rust from black pipe ends up in tools and valves.'],
        ['Diesel, furnace oil and lubrication', ['ms-hex-nipple', 'ms-barrel-nipple'], 'Black, oiled', 'Zinc can react with fuel and flake off into filters, so avoid GI.'],
        ['Borewell, cooling water and garden lines', ['ms-barrel-nipple'], 'GI, medium class', 'Zinc slows rust for years in most cold water.'],
        ['A size change in an old GI line', ['ms-reducing-nipple'], 'GI, same class as the line', 'One part does the work of a socket and a bush.'],
        ['Valve banks and pump sets with no gap', ['ms-close-nipple'], 'Heavy class', 'With no plain wall, light class leaves very little steel under the thread.'],
        ['A nipple that will be welded to a header', ['ms-barrel-nipple'], 'Black, one plain end', 'Weld first, then paint or galvanise the finished header.']
      ]
    },
    compare: {
      title: 'Black, Galvanised or Zinc Plated?',
      columns: ['Finish', 'What it is', 'Good for', 'Avoid on'],
      rows: [
        ['Black', 'Bare steel, usually with a film of oil', 'Oil, fuel, steam, dry air, welding, painting', 'Open storage and wet lines'],
        ['Hot-dip galvanised (GI)', 'Steel dipped in molten zinc, a thick coat', 'Cold water, outdoor and fire lines', 'Fuel oil, welding, very hot water'],
        ['Zinc plated', 'Thin zinc laid on by electric current', 'Hex nipples kept indoors, machine lines', 'Outdoor pipework']
      ],
      note: 'Threads cut after galvanising have no zinc on them. Cover bare threads with zinc-rich paint once the joint is made.'
    },
    enquiry: [
      'GI barrel nipple, 1" NB x 100 mm, IS 1239 medium, BSPT: 2,000 pcs',
      'GI barrel nipple, 2" NB x 150 mm, IS 1239 heavy, BSPT: 400 pcs',
      'Black MS close nipple, 1/2" NB, heavy, BSPT, oiled: 3,000 pcs',
      'MS hex reducing nipple, 3/4" x 1/2", BSPT, zinc plated: 500 pcs',
      'Note: the 2" line is for a fire contract, class to be shown on the invoice'
    ],
    price: [
      'Class: heavy 1" pipe weighs about 22% more than medium, and you pay for that steel.',
      'Coating: hot-dip galvanising is usually charged by weight. Small threaded parts also need their threads cleaned after dipping.',
      'Pipe: seamless A106 costs more than welded pipe. Pay for it only where the line needs it.',
      'Steel rate: pipe prices follow steel, so write the rate date beside each quote you compare.'
    ],
    problems: [
      ['White powder on new GI parts', 'White rust from damp stacking', 'Dry and brush them, then store with an air gap. Reject parts where the zinc is gone.'],
      ['A GI nipple will not enter the fitting', 'Lumps of zinc in the thread', 'Return it or have the thread cleaned. Coat any bare steel afterwards.'],
      ['Red rust only at the joints', 'Zinc was cut away when the pipe was threaded', 'Paint exposed threads on the day of fitting.'],
      ['A steam joint leaks after a few weeks', 'Sealant not made for steam heat', 'Remake it with steam-rated sealant and check the pipe class.'],
      ['Threads strip while tightening', 'Light class pipe with too little wall left', 'Order medium or heavy class for all threaded work.']
    ],
    arrival: [
      'Look for the class band if pipe comes with the nipples. IS 1239 uses yellow for light, blue for medium and red for heavy.',
      'Cut nipples rarely carry the band, so ask for the class in writing on the packing list.',
      'Check zinc with a coating gauge and note the reading on your goods receipt.',
      'Open a bag from the bottom of the load. Damp collects there first.'
    ],
    faqs: [
      { q: 'Is zinc plating the same as galvanising?', a: 'No. Plated zinc is usually 5 to 12 microns thick and suits indoor parts. Hot-dip galvanising is several times thicker and suits water and outdoor lines. Write the one you mean on the order.' },
      { q: 'Can MS nipples be used for steam?', a: 'Yes, in black finish. IS 1239 advises medium or heavy tube for steam, and many boiler houses choose seamless Schedule 80. Steam lines under the Indian Boiler Regulations also need IBR papers, so mention this before you order.' },
      { q: 'Which class do fire lines need?', a: 'Follow the approved drawing or your fire consultant. Many Indian fire contracts name IS 1239 heavy class. Order pipe and nipples together so that the inspector sees one class.' },
      { q: 'Does IS 1239 medium class equal Schedule 40?', a: 'No. They are close but not the same. A 1" medium pipe has a 3.2 mm wall and a 1" Schedule 40 pipe has 3.38 mm. Use one system through the whole job.' }
    ]
  },

  'brass-nipples': {
    intro: 'Brass is quick to fit, does not seize and holds a clean thread, which suits gauges, regulators, meters and air lines. The points to settle are the alloy, the plating and what the nipple will touch. Parts are CNC machined from brass rod and tube.',
    jobs: {
      columns: ['Your job', 'Type to order', 'Alloy and finish', 'Why it fits'],
      rows: [
        ['Pressure gauges and regulators', ['brass-hex-nipple'], 'Natural or nickel plated', 'A spanner fits in the small space behind a gauge.'],
        ['Water meters and stop valves', ['brass-close-nipple', 'brass-barrel-nipple'], 'Ask for DZR brass if the water is hot or aggressive', 'Ordinary brass can lose its zinc in such water and turn weak.'],
        ['Air tools and filter-regulator units', ['brass-reducing-nipple'], 'Natural', 'Drops from the 1/2" main to a 1/4" port in one part.'],
        ['LPG and natural gas manifolds', ['brass-hex-nipple', 'brass-barrel-nipple'], 'Natural, with a gas-rated sealant', 'Brass threads close up well. The gas code for your site comes first.'],
        ['Taps and visible bathroom fittings', ['brass-barrel-nipple', 'brass-close-nipple'], 'Chrome plated', 'Matches the tap and cleans easily.'],
        ['Seawater and salt spray', ['ss-316-nipple'], 'SS 316 in place of brass', 'Common turning brass corrodes in salt water.'],
        ['Ammonia cold stores', ['ss-304-nipple'], 'Stainless in place of brass', 'Ammonia cracks stressed brass, even in small traces.']
      ]
    },
    compare: {
      title: 'Brass Nipple Types Compared',
      columns: ['Type', 'Cut from', 'Length', 'Fitting tip', 'Limit to know'],
      rows: [
        [['brass-barrel-nipple'], 'Rod or tube', '1-1/2" to 8", or to order', 'Use a smooth-jaw wrench. Teeth mark soft brass.', 'Never use a long one as a support'],
        [['brass-hex-nipple'], 'Hex rod', 'Short, set by the hex and two threads', 'Use an open spanner that fits the hex fully', 'Hex size sets the bar cost'],
        [['brass-close-nipple'], 'Rod or tube', 'About twice the thread length', 'Use a nipple holder', 'Easy to strip if forced'],
        [['brass-reducing-nipple'], 'Hex rod', 'Short', 'Fit the larger end first', 'Flow follows the smaller bore']
      ]
    },
    enquiry: [
      'Brass hex nipple, 1/4" x 1/4", BSPT both ends, natural: 10,000 pcs',
      'Brass hex reducing nipple, 1/2" x 1/4", BSPT, nickel plated: 4,000 pcs',
      'Brass barrel nipple, 1/2" x 50 mm, BSPT both ends: 2,000 pcs',
      'Brass close nipple, 3/4", BSPT, chrome plated: 1,000 pcs',
      'Note: say which lines carry drinking water, and give the plating thickness you need'
    ],
    price: [
      'Hex size: a 22 mm hex bar holds 34% more brass per metre than a 19 mm bar.',
      'Bore: a wide bore in solid rod turns good brass into swarf. Ask if tube can be used.',
      'Alloy: dezincification-resistant and lead-free brasses cost more than CW614N or CW617N.',
      'Plating: it adds a second process and a second inspection, so plate only the parts that show or stay damp.'
    ],
    problems: [
      ['Fine cracks some weeks after fitting', 'Stress in the brass plus traces of ammonia', 'Ask for stress-relieved parts and keep ammonia cleaners away.'],
      ['The surface turns red and crumbly in a water line', 'Zinc has washed out of the brass', 'Replace with DZR brass or stainless steel.'],
      ['Threads flatten during fitting', 'Too much force, or the wrong pitch', 'Check the pitch, then tighten less than you would with steel.'],
      ['A plated nipple binds in the port', 'Plating has built up on the thread', 'Ask for threads to be gauged after plating.'],
      ['Green stain around a joint', 'A slow weep that dries as it leaks', 'Remake the joint with fresh sealant.']
    ],
    arrival: [
      'Gauge plated parts as delivered, because the bare size tells you nothing about the finished thread.',
      'Look at the hex corners of plated pieces. Thin plating shows there first.',
      'Check the alloy on the certificate. CW614N and CW617N look identical.',
      'For gas and safety parts, ask for an ammonia stress test (ISO 6957) on samples from the lot.'
    ],
    faqs: [
      { q: 'What is DZR brass and do I need it?', a: 'DZR means dezincification-resistant. A little arsenic, as in CW602N, helps to stop hot or aggressive water from dissolving the zinc. It is not one of the standard grades in the table on this page, so name it in your enquiry if your specification or water needs it.' },
      { q: 'Can brass nipples be used for steam?', a: 'Small low-pressure steam fittings are often brass, but the metal loses strength as it gets hotter. For process steam use stainless or heavy-class MS nipples, and follow the limits in your piping code.' },
      { q: 'Do brass threads need tape?', a: 'Taper threads do. Use PTFE tape or a sealant made for the fluid. Parallel threads seal on a washer instead. Brass needs less force than steel, so stop when the joint is firm.' }
    ]
  },

  'ss-flanges': {
    intro: 'Pick a flange by how the joint will live: how hot, how often it is opened and how it will be inspected. Then fix the class and the face. SS flanges follow ASME B16.5 in Class 150 to 600, from 1/2" to 24" NB.',
    jobs: {
      columns: ['Your joint', 'Type to order', 'Where to start', 'Why it fits'],
      rows: [
        ['Cooling water, utility air and drains', ['ss-slip-on-flange'], 'Class 150, raised face', 'Easy to line up before welding, and light on cost.'],
        ['Steam headers and hot oil', ['ss-weld-neck-flange'], 'Class 300, then check the rating table', 'The tapered hub spreads stress and the butt weld can be X-rayed.'],
        ['Small steam tappings and hydraulic lines', ['ss-socket-weld-flange'], 'Class 300 or 600, up to 2"', 'One outside weld. Avoid it with chlorides or slurry, which sit in the gap.'],
        ['Areas where hot work is banned', ['ss-threaded-flange'], 'Class 150 or 300', 'No welding at all. Keep it off lines that heat, cool or shake.'],
        ['Lines opened every week for cleaning', ['ss-lap-joint-flange'], 'Class 150, with stub ends', 'The loose ring turns to meet the bolts. Only the stub end touches the fluid.'],
        ['Closed ends, future tie-ins and manholes', ['ss-blind-flange'], 'Same class and face as its partner', 'A solid disc that can be taken off later.'],
        ['Flow measurement', ['ss-orifice-flange'], 'Class 300, ordered in pairs', 'Pressure tappings are drilled in the flanges.'],
        ['Tank and reactor nozzles', ['ss-long-weld-neck-flange'], 'Hub length from the vessel drawing', 'Replaces a flange and a pipe stub, and saves one weld.'],
        ['A size change in a tight run', ['ss-reducing-flange'], 'Class of the larger side', 'Saves a reducer. Keep it away from pump inlets, where the sudden step upsets flow.']
      ]
    },
    compare: {
      title: 'SS Flange Types Compared',
      columns: ['Type', 'Welds per flange', 'Can the weld be X-rayed?', 'Order with it', 'Limit to know'],
      rows: [
        [['ss-slip-on-flange'], 'Two fillet welds', 'No, surface checks only', 'Studs and gasket', 'Not the first choice for cyclic loads'],
        [['ss-weld-neck-flange'], 'One butt weld', 'Yes', 'Pipe schedule for the bore', 'Heavier, and the pipe must be cut square'],
        [['ss-blind-flange'], 'None', 'No weld', 'Lifting eye or davit for large sizes', 'Heaviest type in big sizes'],
        [['ss-socket-weld-flange'], 'One fillet weld', 'No, surface checks only', 'Pipe schedule', 'Leave about 1.6 mm behind the pipe before welding'],
        [['ss-threaded-flange'], 'None', 'No weld', 'Thread sealant', 'Thread is the weak point under bending'],
        [['ss-lap-joint-flange'], 'One butt weld on the stub end', 'Yes, on the stub end', 'Stub ends, same schedule as the pipe', 'Weak under bending'],
        [['ss-orifice-flange'], 'One butt weld on weld neck types', 'Yes, on weld neck types', 'Plate, two gaskets, jack screws, plugs', 'Weld must be ground smooth inside'],
        [['ss-long-weld-neck-flange'], 'One, into the vessel', 'As the vessel code says', 'Nozzle drawing', 'Made to order'],
        [['ss-reducing-flange'], 'One butt or two fillet welds', 'Only on weld neck types', 'Both pipe sizes and schedules', 'Quote the flange size first, then the bore']
      ]
    },
    enquiry: [
      'Slip-on flange, 2" NB, Class 150, RF, SS 304L: 120 pcs',
      'Weld neck flange, 4" NB, Class 300, RF, SS 316L, Sch 40S bore: 40 pcs',
      'Blind flange, 6" NB, Class 150, RF, SS 304L: 12 pcs',
      'Threaded flange, 1" NB, Class 150, RF, SS 316, NPT: 60 pcs',
      'Stud sets and gaskets: quote on separate lines',
      'All lines: ASTM A182, heat number on the rim, EN 10204 3.1 certificate'
    ],
    price: [
      'Class: at 4" the outside diameter grows from 230 mm in Class 150 to 255 mm in Class 300, and the flange gets thicker too.',
      'Type: the hub of a weld neck takes more forged steel than a slip-on of the same size.',
      'Face: RTJ grooves and special face finishes are extra machining.',
      'Tests: corrosion tests, PMI and outside inspection are often charged by lot or by visit, so put more flanges under each one.'
    ],
    problems: [
      ['Bolt holes do not line up', 'Class 150 meets Class 300, or ASME meets DIN', 'Compare bolt circles before anything is welded.'],
      ['The joint leaks on one side', 'Bolts tightened in a circle, or pipes out of line', 'Loosen, line up the pipes, then tighten in a star pattern in at least three rounds.'],
      ['A leak after the first heat-up', 'The gasket settled and the bolts lost load', 'Cool and depressurise the line, then tighten again as the gasket maker advises.'],
      ['Stainless studs seize', 'Nut and stud weld themselves together under friction', 'Use anti-seize paste, and different grades for stud and nut.'],
      ['A cast-iron flange cracks', 'A raised face was bolted to a flat face', 'Use a flat-face flange with a full-face gasket.'],
      ['Rust spots on a new flange', 'Iron dust from racks, tools or straps', 'Pickle and passivate. Store stainless away from carbon steel.']
    ],
    arrival: [
      'Read the rim: maker, A182 grade, size, class, B16.5 and heat number should all be there.',
      'Measure the bolt circle and one bolt hole on each size.',
      'Look across the face in low light. No scratch should run from the bore to the outer edge.',
      'Check the bore of weld neck flanges against your pipe before they go to site.',
      'Leave the face covers on until fit-up.'
    ],
    faqs: [
      { q: 'Should a project buy weld neck or slip-on flanges?', a: 'For the same class and material, both carry the same ASME B16.5 pressure rating. Weld neck flanges are chosen for heat, bending and cyclic loads, and their single butt weld can be fully X-rayed. Slip-on flanges are lighter, cheaper and easier to line up, so they suit utility lines.' },
      { q: 'Do 304L and 316L flanges carry the same pressure as 304 and 316?', a: 'Not on their own. At room temperature a Class 150 flange in SS 304 or 316 is rated at about 19 bar, and one in 304L or 316L at about 15.9 bar. Dual-certified 304/304L or 316/316L material meets both. Ratings fall as temperature rises, so read the ASME B16.5 table for your conditions.' },
      { q: 'Can an ASME flange be bolted to a DIN flange?', a: 'As a rule, no. At 4" (DN 100), Class 150 has a 190.5 mm bolt circle and PN 16 has 180 mm. Name the standard of the other flange in your enquiry.' },
      { q: 'How many studs and gaskets do 100 joints need?', a: 'Each joint takes two flanges, one gasket, one stud per hole and two nuts per stud. For 100 joints of 4" Class 150 that is 200 flanges, 100 gaskets, 800 studs and 1,600 nuts. Add a few spare gaskets.' }
    ]
  },

  'ss-couplings': {
    intro: 'Couplings look alike and differ in one thing that matters: how the joint is held and whether it can be opened again. Forged types follow ASME B16.11 in ASTM A182 steel. Bar-machined and pipe-based types cover lighter lines.',
    jobs: {
      columns: ['Your job', 'Type to order', 'Class and grade', 'Why it fits'],
      rows: [
        ['Extending a threaded pipe run', ['ss-full-coupling'], 'SS 304, by pipe wall', 'Simple sleeve with a female thread at each end.'],
        ['Drain, gauge or thermowell point on a tank', ['ss-half-coupling'], 'Class 3000, same L grade as the tank', 'One end is welded on. The full thread faces out.'],
        ['Steam tracing and pumps that shake', ['ss-socket-weld-coupling'], 'Class 3000, F304L or F316L', 'No thread to cut into the pipe wall or work loose.'],
        ['Oil, gas and high-pressure hydraulics', ['ss-forged-coupling', 'ss-threaded-coupling'], 'Class 3000 or 6000, matched to pipe wall', 'Forged steel with a published class.'],
        ['Joining 1" pipe to 1/2" pipe', ['ss-reducing-coupling'], 'As the larger line', 'One part, two thread sizes.'],
        ['Instrument air and gauge panels', ['ss-hex-coupling'], 'SS 304 or 316, up to 2"', 'Two spanners do the job, with no wrench marks.'],
        ['A port that must clear cladding or a wall', ['ss-extended-coupling'], 'Length from the wall thickness', 'The thread comes out past the insulation.'],
        ['Thin-wall lines that stay closed', ['ss-welded-coupling'], 'Sch 10 or 40, L grade', 'Thin pipe cannot take a standard thread, so weld it.']
      ],
      note: 'A coupling needs one of the two pipes to turn. If neither can, fit a union or a flange pair at that point.'
    },
    compare: {
      title: 'SS Coupling Types Compared',
      columns: ['Type', 'Held by', 'Made from', 'Can it be opened?', 'Limit to know'],
      rows: [
        [['ss-full-coupling'], 'Two female threads', 'Pipe or bar', 'Yes, if a pipe can turn', 'No forged class unless you ask for one'],
        [['ss-half-coupling'], 'One weld, one thread', 'Forging or bar', 'Threaded side only', 'Welding heat can close up the thread'],
        [['ss-reducing-coupling'], 'Two female threads', 'Bar or forging', 'Yes, if a pipe can turn', 'Common size pairs are quicker to make'],
        [['ss-threaded-coupling'], 'Two female threads', 'ASTM A182 forging', 'Yes, if a pipe can turn', 'Wants thick pipe behind it'],
        [['ss-socket-weld-coupling'], 'Two fillet welds', 'ASTM A182 forging', 'No, cut it out', 'Small gap inside can trap fluid'],
        [['ss-hex-coupling'], 'Two female threads', 'Hex bar', 'Yes, with spanners', 'Sizes to 2"'],
        [['ss-extended-coupling'], 'Two female threads', 'Bar or pipe', 'Yes, if a pipe can turn', 'State overall length and thread depth'],
        [['ss-welded-coupling'], 'Welds at both ends', 'Pipe', 'No, cut it out', 'Wall must suit the pipe on each side'],
        [['ss-forged-coupling'], 'Threads or sockets', 'Forged billet', 'Threaded type only', 'Bulky in Class 6000']
      ]
    },
    enquiry: [
      'Full coupling, 1" NB, SS 304, BSPT, bar machined: 500 pcs',
      'Half coupling, 3/4" NB, Class 6000, F304L, NPT thread, plain weld end: 350 pcs',
      'Socket weld coupling, 1" NB, Class 3000, F304L, for Sch 80 pipe: 300 pcs',
      'Reducing coupling, 1" x 1/2", SS 316, BSPT: 250 pcs',
      'Extended coupling, 3/4" NB, SS 304, BSPP, 150 mm overall: 60 pcs'
    ],
    price: [
      'Class: a 1" threaded coupling is 44 mm across in Class 3000 and 57 mm in Class 6000, at the same length.',
      'Route: A182 forgings usually cost more than bar-machined parts, and they bring a B16.11 class.',
      'Length: extended types are paid for by bar weight and by the time to bore them.',
      'Mix: ten reducing pairs of 50 pieces take ten set-ups. Two pairs of 250 take two.'
    ],
    problems: [
      ['A socket weld cracks when the line heats up', 'The pipe was pushed hard against the bottom of the socket', 'Pull it back about 1.6 mm before welding.'],
      ['A half coupling is tight after welding', 'Heat has moved the thread', 'Weld in short runs with a plug fitted, then run a tap or gauge through.'],
      ['Both threads look good and the joint still leaks', 'The pipe thread was cut too deep', 'Gauge the pipe end as well as the coupling.'],
      ['A rust line beside the weld', 'Heat tint was left on, or the grade is not low carbon', 'Pickle and passivate. Order L grade for welded parts.'],
      ['The line cannot be taken apart', 'No union was planned', 'Add a union on each side of pumps and valves.']
    ],
    arrival: [
      'Run a plug gauge into both ends. The two threads should be on one line.',
      'On forged parts, look for the maker, A182 grade, class and heat number.',
      'Bar-machined parts carry only the marks you asked for, so check them against the order.',
      'Slide a short piece of your pipe into a socket weld coupling. It should enter freely with little play.'
    ],
    faqs: [
      { q: 'Does a Class 3000 coupling suit Schedule 40 pipe?', a: 'Yes, it fits, but the pipe is then the weaker part. ASME B16.11 rates a Class 3000 threaded coupling against Schedule 160 pipe, and a Class 3000 socket weld coupling against Schedule 80.' },
      { q: 'Do all SS couplings have a pressure class?', a: 'No. Class 3000 and 6000 belong to forged fittings made to ASME B16.11. Couplings cut from pipe or bar carry no class of their own. If your line list names a class, order the forged type.' },
      { q: 'Coupling or union: which one do I need?', a: 'Use a coupling where the joint will stay closed or one pipe can be turned. Use a union next to pumps, valves and meters, because it opens without turning the pipe.' }
    ]
  },

  'ss-ms-tubes': {
    intro: 'Tube is bought by standard first and size second, because the standard tells you what was tested. The first table goes from the job to the tube. The second shows what each standard covers, so that two quotes can be compared fairly. Our stainless steel tubes carry the BIS mark.',
    jobs: {
      columns: ['Your job', 'Tube to order', 'Standard to quote', 'Buying note'],
      rows: [
        ['Railings and balusters', ['ss-round-tube', 'ss-mirror-polished-tube'], 'ASTM A554', 'SS 304 indoors, SS 316 near the sea.'],
        ['Machine frames and conveyors', ['ss-square-tube', 'ss-rectangular-tube'], 'ASTM A554', 'Give the corner radius if parts fit inside.'],
        ['Heat exchangers and condensers', ['ss-seamless-tube', 'ss-welded-tube'], 'ASTM A213 seamless, A249 welded', 'Send the tube sheet hole size with the enquiry.'],
        ['Instrument and hydraulic lines', ['ss-seamless-tube'], 'ASTM A269, annealed', 'Soft tube bends and seals in compression fittings.'],
        ['Sensors, dosing and gas sampling', ['ss-capillary-tube'], 'ASTM A269 or A213', 'State the bore. Outside size alone is not enough.'],
        ['Low-pressure process lines', ['ss-welded-tube'], 'ASTM A269', 'Ask for a leak test on every length.'],
        ['Sheds, trusses and poles', ['ms-round-tube'], 'IS 1161', 'Name the grade, such as YSt 210 or YSt 240.'],
        ['Gates, racks and platforms', ['ms-square-tube', 'ms-rectangular-tube'], 'IS 4923', 'Take the wall from the design, not from an older job.']
      ],
      note: 'Water, gas and fire lines use pipe, not structural tube. Ask for IS 1239 pipe there.'
    },
    compare: {
      title: 'Tube Standards Compared',
      columns: ['Standard', 'What it covers', 'For pressure lines?', 'Know this'],
      rows: [
        ['ASTM A269', 'Seamless and welded stainless tube for general corrosive service', 'Yes', 'The usual choice for process and instrument tube'],
        ['ASTM A213', 'Seamless boiler and heat-exchanger tube', 'Yes', 'Often named in exchanger drawings'],
        ['ASTM A249', 'Welded boiler, condenser and heat-exchanger tube', 'Yes', 'The weld is worked and annealed'],
        ['ASTM A312', 'Stainless pipe, seamless and welded', 'Yes', 'Sold by nominal bore and schedule, not tube size'],
        ['ASTM A554', 'Welded stainless mechanical and ornamental tube', 'No', 'Bought for shape and finish'],
        ['IS 1161', 'Round steel tube for structures', 'No', 'Grades are named by yield strength'],
        ['IS 4923', 'Square and rectangular hollow steel sections', 'No', 'Used for frames and columns'],
        ['IS 1239 Part 1', 'Mild steel pipe for water, gas, air and steam', 'Yes', 'Light, medium and heavy class'],
        ['IS 17875 and IS 17876', 'Stainless pipe and tube for general service, seamless and welded', 'By size and grade', 'On the BIS compulsory list, see the FAQ below']
      ]
    },
    enquiry: [
      'SS 304 round tube, 38.1 x 1.5 mm, ASTM A554, 320 grit, 6 m lengths: 2,000 kg',
      'SS 316L seamless tube, 12.7 x 1.24 mm, ASTM A269, bright annealed: 1,500 m',
      'MS square tube, 40 x 40 x 2.6 mm, IS 4923 YSt 210, galvanised, 6 m lengths: 5 tonnes',
      'MS rectangular tube, 80 x 40 x 3.2 mm, IS 4923, oiled, cut to 1,480 mm: 300 pcs',
      'Note: mill certificate for all lines, BIS licence number where it applies'
    ],
    price: [
      'Wall: a 50 mm round tube with a 2.0 mm wall weighs about 32% more than one with 1.5 mm.',
      'Cut length: a 6 m bar gives four pieces of 1,480 mm but only three of 1,520 mm.',
      'Polish: it is priced by surface, so it adds more per kilo on thin tube.',
      'Making: seamless costs more than welded. Structural work rarely needs it.'
    ],
    problems: [
      ['The tube splits on a bend', 'Hard tube, or a radius that is too tight', 'Order annealed tube and start at two to three times the outside diameter.'],
      ['Brown spots on a new railing', 'SS 304 or a 200-series grade in salt air', 'Use SS 316 by the sea and wash the rail with clean water.'],
      ['The weld line shows through the polish', 'The seam was not ground before polishing', 'Ask for a ground seam and turn it to the hidden side.'],
      ['A welded frame is out of square', 'Heat pulled the joints one after another', 'Tack every corner first, then weld opposite sides in turn.'],
      ['GI tube rusts at the welds', 'Welding burned off the zinc', 'Clean to bright steel and use zinc-rich paint.']
    ],
    arrival: [
      'Measure the wall at four points on each end, and not over the weld seam.',
      'Match the ink line on the tube with the certificate: standard, grade, size, heat number and BIS mark where it applies.',
      'Check a square tube for twist by laying it on a flat table.',
      'Unload stainless with cloth slings and rack it apart from mild steel.',
      'Photograph dents before the truck leaves.'
    ],
    faqs: [
      { q: 'Does stainless tube need a BIS mark in India?', a: 'Stainless steel pipes and tubes for general service come under the Stainless Steel Pipes and Tubes (Quality Control) Order, 2025. It covers IS 17875 (seamless) and IS 17876 (welded) and has applied since 1 August 2025. Mild steel tube to IS 1239 Part 1 is also on the BIS compulsory list. Our stainless steel tubes carry the BIS mark. Ask for the licence number with your quote and match it with the mark on the tube. Scope and exemptions can change, so check the current list on the BIS website.' },
      { q: 'Can ASTM A554 tube carry pressure?', a: 'It should not. A554 is a mechanical tube standard for frames, furniture and railings. For pressure, order ASTM A269, A213 or A249 tube, or A312 pipe.' },
      { q: 'How do I avoid getting a 200-series tube in place of SS 304?', a: 'The two look the same when new, but 200-series steel has less nickel and rusts sooner outdoors. Write SS 304 and the standard on the order, ask for the mill certificate and test one length from each bundle with a PMI gun.' }
    ]
  },

  'ss-sheets-circles': {
    intro: 'Three choices set the cost of an SS sheet order: grade, finish and how well your parts nest on the sheet. Sheets, circles and plates are supplied in SS 304, 304L, 316 and 316L to ASTM A240, cut to size on request.',
    jobs: {
      columns: ['Your job', 'Product to order', 'Grade and finish', 'Why it fits'],
      rows: [
        ['Kitchen counters and food equipment', ['ss-304-sheet'], 'SS 304, No. 4', 'The brushed face hides small marks and wipes clean.'],
        ['Chemical, pharma and coastal tanks', ['ss-316-sheet', 'ss-plate'], 'SS 316L, 2B or No. 1', 'Low carbon protects the weld area.'],
        ['Cookware, lids and tank ends', ['ss-circle'], 'SS 304 or 430, 2B or BA', 'Round blanks go straight to the press or spinning lathe.'],
        ['Filters, guards and speaker grilles', ['ss-perforated-sheet'], 'SS 304, 2B', 'Open area and hole size decide flow and strength.'],
        ['Stairs, ramps and loading bays', ['ss-chequered-plate'], 'SS 304, 3 mm and above', 'The raised pattern gives grip when wet.'],
        ['Lift cabins, lobbies and signs', ['ss-decorative-sheet'], 'SS 304, hairline or PVD colour', 'Order all panels from one batch.'],
        ['Base plates and machined blocks', ['ss-plate'], 'SS 304, No. 1', 'Allow metal for machining both faces.'],
        ['Roll forming and high-volume pressing', ['ss-coil'], 'SS 304 or 430, 2B', 'No sheet ends to scrap.'],
        ['Motor and pump alignment', ['ss-shim-sheet'], 'SS 304, 0.05 to 0.5 mm', 'Thin, hard and even in thickness.']
      ]
    },
    compare: {
      title: 'SS Sheet Finishes Compared',
      columns: ['Finish', 'How it is made', 'How it looks', 'Good for', 'Think twice for'],
      rows: [
        ['No. 1', 'Hot rolled, annealed and pickled', 'Dull and slightly rough', 'Plate, tanks, bases', 'Anything on show'],
        ['2B', 'Cold rolled, annealed and lightly rolled again', 'Smooth and grey', 'Tanks, ducts, general fabrication', 'Decorative panels'],
        ['BA', 'Cold rolled and annealed in a protected furnace', 'Bright, close to a mirror', 'Trim, cookware, reflectors', 'Heavy fabrication, as scratches show'],
        ['No. 4', 'Polished with a fine belt', 'Short straight grain', 'Kitchens, lifts, panels', 'Salt air, as the grain holds dirt'],
        ['Hairline (HL)', 'Polished in one direction', 'Long unbroken lines', 'Lift doors, facades', 'Parts with many welds'],
        ['No. 8', 'Polished and buffed', 'Mirror', 'Signs, ceilings, decoration', 'Surfaces people touch']
      ],
      note: 'Roughness (Ra) for one finish differs between mills and thicknesses. If your process needs a limit, write the Ra value on the order.'
    },
    extra: {
      id: 'swg-chart',
      title: 'SWG Gauge to Millimetres for SS Sheet',
      caption: 'Standard Wire Gauge sizes. Weight is calculated for SS 304 (density 7.93 g/cm³).',
      columns: ['SWG', 'Thickness (mm)', 'Weight (kg per m²)', '1220 × 2440 mm sheet (kg)'],
      rows: SWG.map(([gauge, mm]) => [String(gauge), mm.toFixed(2), (mm * DENSITY.ss304).toFixed(1), (mm * DENSITY.ss304 * 1.22 * 2.44).toFixed(1)]),
      note: 'Mills roll to round sizes such as 0.9, 1.2 and 1.5 mm. Write millimetres on the order and use the gauge only as a guide.'
    },
    enquiry: [
      'SS 304 sheet, 2B, 1.5 x 1250 x 2500 mm, PVC film on one side: 100 sheets',
      'SS 316L sheet, 2B, 3 x 1500 x 3000 mm: 2,000 kg',
      'SS 430 circle, 240 mm dia. x 0.8 mm, BA, drawing quality: 5,000 pcs',
      'SS 304 perforated sheet, 2 mm, 5 mm round holes at 8 mm pitch, staggered, 1000 x 2000 mm: 60 sheets',
      'Note: thickness tolerance, and billing by actual or calculated weight'
    ],
    price: [
      'Thickness: thin sheet costs more per kilo, because it goes through the mill more times.',
      'Alloy: SS 304 and 316 follow the nickel price. SS 430 has almost no nickel, so it moves less.',
      'Shape: a circle uses at most 78.5% of the square it is cut from. The rest is scrap you pay for.',
      'Surface: film and polishing are priced by area, so they weigh more on thin sheet.'
    ],
    problems: [
      ['Brown tea stains on outdoor panels', 'Salt and dust sitting in a rough finish', 'Choose SS 316 with a smoother face, and wash it often.'],
      ['Circles crack during deep drawing', 'Hard material, dry tools or too deep a draw', 'Ask for drawing-quality annealed blanks and add a second stage.'],
      ['Panels side by side differ in shade', 'Two coils, or grain turned the other way', 'Use one coil and mark the grain direction on every piece.'],
      ['Sheet curls after laser cutting', 'Stress locked in during rolling', 'Ask for levelled sheet and spread the cuts across it.'],
      ['Film tears and leaves glue behind', 'Film is old or stood in the sun', 'Store under cover and peel within the time the film maker gives.']
    ],
    arrival: [
      'Measure thickness at least 25 mm in from the edge, at several points.',
      'Measure both diagonals. Equal diagonals mean a square sheet.',
      'Use a magnet to separate SS 430 from SS 304. It cannot separate SS 304 from 316 or 201, so rely on the certificate or a PMI test.',
      'Lift the film at one corner to see the finish, then press it back.',
      'Write the coil or heat number on every offcut you keep.'
    ],
    faqs: [
      { q: 'What is 18 gauge SS sheet in mm?', a: '18 SWG is 1.22 mm. Some American stainless charts give 18 gauge as 1.27 mm. Write the thickness in millimetres on the order so that nobody has to guess.' },
      { q: 'Should cookware circles be SS 304 or SS 430?', a: 'SS 304 resists food acids better and draws deeper. SS 430 costs less and is magnetic, so it works on an induction hob. Many pots use an SS 304 body with a magnetic base.' },
      { q: 'Is SS 201 a safe way to save money?', a: 'Only for dry indoor goods. SS 201 has less nickel and more manganese than SS 304, so it costs less and rusts sooner. Keep the two apart in your store, because they look the same.' }
    ]
  },

  'brass-parts': {
    headings: { charts: 'Brass Grade and Tolerance Charts' },
    intro: 'Small brass parts are bought by the thousand, so a small saving on the drawing is repeated on every piece. Start from what the part has to do. Parts are CNC machined in CW614N, CW617N, IS 319 or equivalent brass.',
    jobs: {
      columns: ['What the part does', 'Part to order', 'Alloy and finish', 'Point to settle first'],
      rows: [
        ['Spacers, stems and valve parts', ['brass-turned-parts'], 'CW614N, natural', 'Largest diameter, because it sets the bar size.'],
        ['Turns and branches in air, gas or water', ['brass-fittings'], 'CW617N, forged or machined', 'Thread, leak test pressure and drinking-water rules.'],
        ['Guides a slow, light shaft', ['brass-bushes'], 'CW614N, natural', 'Load and oil. Heavy or dry running needs a bronze.'],
        ['Fixes near magnets or sensors', ['brass-nuts', 'brass-washers'], 'Natural or nickel plated', 'Tightening torque, which is lower than for steel.'],
        ['Puts a metal thread in plastic', ['brass-inserts'], 'CW614N, natural', 'Moulded in, heat-set or pressed in.'],
        ['Seals a cable into a box', ['brass-cable-glands'], 'Nickel plated', 'Cable outside diameter and armour.'],
        ['Carries current in meters and switches', ['brass-terminals'], 'Tin or nickel plated', 'Current, screw size and contact area.']
      ]
    },
    compare: {
      title: 'Brass Parts Compared',
      columns: ['Part', 'Cut from', 'Dimension that matters most', 'Limit to know'],
      rows: [
        [['brass-turned-parts'], 'Round rod', 'Fit diameters and their concentricity', 'Thin walls bend in the chuck'],
        [['brass-fittings'], 'Rod or forging', 'Thread gauge and sealing face', 'Forgings need a die'],
        [['brass-bushes'], 'Rod or tube', 'Bore after pressing in', 'The bore closes slightly when pressed'],
        [['brass-nuts'], 'Hex rod', 'Thread and size across flats', 'Strips sooner than a steel nut'],
        [['brass-washers'], 'Strip or rod', 'Thickness and flatness', 'Punched edges have a burr side'],
        [['brass-inserts'], 'Round rod', 'Knurl diameter', 'Holding force depends on your plastic and hole'],
        [['brass-cable-glands'], 'Hex rod', 'Entry thread and cable range', 'IP rating holds only with the right cable size'],
        [['brass-terminals'], 'Round rod', 'Contact face and thread', 'Brass carries about a quarter of what copper does']
      ]
    },
    enquiry: [
      'Spacer, drawing SP-104 rev B, CW614N, 12 mm dia. x 25 mm, M5 through: 20,000 pcs a year, 5,000 per release',
      'Moulded-in insert, M4 x 8 mm, diamond knurl: 50,000 pcs',
      'Hex nut, M10, DIN 934, nickel plated: 10,000 pcs',
      'Cable gland, M20, single compression, for 6 to 12 mm cable, nickel plated: 3,000 pcs',
      'Note: mark the critical dimensions and give the count per bag'
    ],
    price: [
      'Bar size: a 12 mm pin with a 20 mm collar is cut from 20 mm bar, which holds 2.8 times the brass of 12 mm bar.',
      'Second side: cross holes, slots and threads at the back need another clamping or a slower machine.',
      'Deep holes: beyond about ten times the diameter, drilling slows down sharply.',
      'Plating: masking a contact face or a thread is handwork. Avoid it if the design allows.'
    ],
    problems: [
      ['Threads are tight after plating', 'Plating adds about four times its thickness to the pitch diameter', 'Allow for it on the drawing and gauge after plating.'],
      ['Inserts pull out of the plastic', 'Hole too large, or a knurl too fine for the material', 'Test three hole sizes in your own plastic before the bulk order.'],
      ['Parts crack after pressing or crimping', 'Free-cutting brass does not like being bent', 'Ask for a more ductile alloy, or relieve the stress.'],
      ['Burrs block a cross hole', 'The drawing has no edge note', 'Write "deburr" and the largest edge break you accept.'],
      ['Dark spots in the store', 'Damp cartons and finger marks', 'Use closed bags with a drying agent, and gloves for polished parts.'],
      ['A terminal runs hot', 'Loose screw or too little contact area', 'Check the torque. Use copper if the current is high.']
    ],
    arrival: [
      'Gauge threads with a go/no-go gauge, plated parts included.',
      'Look into cross holes and thread starts with a magnifier.',
      'Tap a few parts over white paper. Swarf in blind holes falls out.',
      'Compare the lead content on the certificate with the grade you ordered.'
    ],
    faqs: [
      { q: 'Should brass fittings be forged or turned from bar?', a: 'Forging suits elbows, tees and other shapes that would waste a lot of bar. It needs a die, so it pays on larger lots. Turning from bar needs no die and suits straight, round parts and smaller lots.' },
      { q: 'Can brass replace copper in electrical parts?', a: 'For light and medium current, yes. Brass conducts roughly a quarter as well as copper, but it is stronger, cheaper to machine and holds a thread better. Use copper where the current is high.' },
      { q: 'What plating thickness should I ask for?', a: 'About 5 microns of nickel is common for indoor parts, and 8 to 10 microns or more for damp places. Write the minimum thickness and the face where it is measured.' }
    ]
  },

  'custom-manufacturing': {
    headings: { choose: 'How to Choose a Process', bulk: 'Ordering Custom Parts in Bulk', problems: 'Fabrication Problems and Fixes', charts: 'Drawing Rules and Tolerance Chart' },
    intro: 'The same bracket can be laser cut, pressed or welded, and the right route changes with quantity. Match your part to a process here, then send the drawing. Work covers stainless steel, mild steel, brass and aluminium in an ISO 9001:2015 certified facility.',
    jobs: {
      columns: ['Your part', 'Service to ask for', 'Quantity it suits', 'Why it fits'],
      rows: [
        ['A new design that nobody has built yet', ['prototype-development'], '1 to 50', 'Finds the wrong hole before it is repeated.'],
        ['Flat brackets, gussets and base plates', ['laser-cutting'], 'One to a few thousand', 'The file is the tool, so changes cost little.'],
        ['Covers, trays, panels and enclosures', ['sheet-metal-fabrication'], 'Ten to a few thousand', 'Cut, bent and joined from one sheet thickness.'],
        ['Clips, contacts and small washers', ['press-components'], 'Tens of thousands', 'The die costs money once. Each stroke costs very little.'],
        ['Tanks, hoppers, frames and skids', ['welding-fabrication'], 'One to fifty', 'Size and strength matter more than speed.'],
        ['One machined part needed every month', ['mass-production'], 'Hundreds to lakhs', 'A fixed process with checks during the run.'],
        ['Parts that need cutting, machining and welding', ['custom-metal-fabrication'], 'Any', 'One order and one drawing set for the whole assembly.'],
        ['Stainless parts that customers will see', ['surface-finishing-polishing'], 'Any', 'Approve one sample first, then match the lot to it.']
      ]
    },
    compare: {
      title: 'Manufacturing Routes Compared',
      columns: ['Route', 'Cost before the first piece', 'What each piece costs', 'Usual accuracy', 'Weak point'],
      rows: [
        [['laser-cutting'], 'None', 'Length of cut and thickness', '±0.1 to ±0.2 mm', 'Heat marks the edge on thick plate'],
        [['press-components'], 'Press tool', 'Lowest at high volume', 'Set by the tool', 'A design change means a tool change'],
        [['sheet-metal-fabrication'], 'Small', 'Number of bends and joints', 'About ±0.2 mm per bend', 'Errors add up from bend to bend'],
        [['welding-fabrication'], 'Fixture for repeat work', 'Metres of weld and grinding', 'As per drawing', 'Heat pulls parts out of shape'],
        [['cnc-machined-components'], 'Program and holding', 'Machine time', 'About ±0.02 mm', 'Slow for large, simple shapes'],
        [['surface-finishing-polishing'], 'Approved sample', 'Surface area', 'By eye or Ra value', 'Cannot hide deep scratches']
      ]
    },
    extra: {
      id: 'sheet-rules-chart',
      wrap: true,
      title: 'Drawing Rules for Cut and Bent Parts',
      caption: 'Rules of thumb found in published sheet-metal design guides. A trial piece decides.',
      columns: ['Feature', 'Start with', 'What goes wrong below it'],
      rows: [
        ['Punched hole size', 'No smaller than the sheet thickness, and larger in stainless', 'Punches break or wear fast'],
        ['Hole to bend distance', '2 to 3 times the thickness, plus the bend radius', 'Round holes turn oval'],
        ['Inside bend radius', 'Equal to the sheet thickness', 'The outside of the bend can crack'],
        ['Bend at the edge of a cut', 'Add a relief slot', 'The corner tears'],
        ['Dimensions across several bends', 'Measure from one edge', 'Small errors add up']
      ],
      note: 'If your part breaks one of these rules for a good reason, say so on the drawing.'
    },
    enquiry: [
      'Bracket, drawing BR-12 rev C, MS 3 mm, laser cut, two bends, powder coated black: 500 pcs',
      'Cover tray, drawing CT-07 rev A, SS 304 1.2 mm, No. 4 finish outside: 200 pcs',
      'Contact clip, drawing CC-31 rev B, brass 0.8 mm: 100,000 pcs a year, press tool quoted separately',
      'Skid frame, drawing SK-02 rev D, MS 100 x 50 x 4 mm tube, welded, with primer: 6 nos.',
      'Files: STEP model, DXF flat pattern and PDF drawing for each part'
    ],
    price: [
      'Cut length: many small slots cost more on a laser than one long outside edge.',
      'Bends: each one is a separate movement by hand or robot. Six bends on a small bracket can cost more than its steel.',
      'Grinding: making a weld flush can take longer than the weld itself. Mark only the seams that show.',
      'Colour: every paint change means cleaning the gun, so group parts by colour.'
    ],
    problems: [
      ['Holes near a bend turn oval', 'They sit inside the bend zone', 'Move the hole out, or drill it after bending.'],
      ['A frame pulls out of square', 'One side was fully welded first', 'Tack all joints, then weld in a balanced order in a fixture.'],
      ['Powder coat chips at the edges', 'Sharp edges hold too little powder', 'Ask for edges to be rounded before coating.'],
      ['Stainless rusts at the welds', 'Heat tint, or a brush used on mild steel', 'Pickle the seams and keep separate tools for stainless.'],
      ['Every part passes and the assembly does not fit', 'Tolerances pile up across parts', 'Set one common datum and check a trial assembly.'],
      ['Bulk parts differ from the sample', 'Drawing and sample do not agree', 'State which one rules before production starts.']
    ],
    arrival: [
      'Fit one part to its mating part before you unpack the lot.',
      'Measure both diagonals on frames and covers.',
      'Test paint with a thickness gauge and a cross-cut test (ISO 2409) on one spare piece.',
      'Check the count of small hardware packed with each assembly.'
    ],
    faqs: [
      { q: 'When does a press tool pay back against laser cutting?', a: 'Divide the tool cost by the saving per piece. For example, a tool of ₹1,00,000 that saves ₹5 a piece pays back after 20,000 pieces. Add tool upkeep and the cost of any design change. These figures only show the method and are not a quote.' },
      { q: 'What is the best file for laser cutting?', a: 'A DXF or DWG at full size in millimetres, with closed outlines and no doubled lines. Add a PDF with the thickness, grade, quantity and any bend lines.' },
      { q: 'Is stainless harder to form than mild steel?', a: 'Yes. It needs more force, springs back further and gets harder as it is worked. A tool made for mild steel may not give the same angle in stainless, so approve a stainless sample.' }
    ]
  },

  'cnc-machining-services': {
    headings: { choose: 'How to Choose a Machining Process', bulk: 'Ordering CNC Parts in Bulk', problems: 'Machining Problems and Fixes', charts: 'Machining Cost, Tolerance and Thread Charts' },
    intro: 'Machine time is most of what you pay for in a turned or milled part. The process, the material and a few drawing details set that time. These tables show how, from single prototypes to production batches.',
    jobs: {
      columns: ['Your part', 'Process to ask for', 'Usual accuracy', 'Why it fits'],
      rows: [
        ['Pins, rings and round fittings', ['cnc-turning'], '±0.02 mm', 'Bar feeds in and finished parts drop out.'],
        ['Blocks, plates, slots and pockets', ['cnc-milling'], '±0.02 to ±0.05 mm', 'The cutter moves round a part that stays still.'],
        ['Accurate hole patterns and bores', ['vmc-machining'], 'Hole position to ±0.05 mm', 'All holes come from one zero point.'],
        ['Plates with many plain holes', ['cnc-drilling'], '±0.05 mm drilled, H7 reamed', 'Fast, with no milling needed.'],
        ['Angled ports and curved shapes', ['multi-axis-cnc-machining'], '±0.02 to ±0.05 mm', 'Several faces are reached in one clamping.'],
        ['Parts that need turning and milling', ['cnc-machined-components'], '±0.02 mm', 'One plan covers both steps and the fit between them.'],
        ['Shaft and bush pairs', ['precision-shafts-bushes'], 'h7 on the shaft', 'The clearance is planned across both parts.'],
        ['Pipe, metric or UNC threads', ['cnc-thread-cutting'], '6g/6H, checked by gauge', 'Threads are cut after the other faces, so they stay in line.'],
        ['Special studs, bolts and pins', ['custom-cnc-fasteners'], 'As per drawing', 'For lengths and heads that shops do not stock.']
      ]
    },
    compare: {
      title: 'How the Material Changes the Job',
      columns: ['Material', 'How it cuts', 'Effect on cost', 'Say this on the order'],
      rows: [
        ['SS 304 and 316', 'Slowly. It gets harder as the tool rubs.', 'More machine time and more tools', 'Whether a free-cutting grade such as SS 303 is allowed'],
        ['Mild steel', 'Easily', 'Low metal cost and fair speed', 'Rust protection: oil, plating or paint'],
        ['Alloy steel', 'Slower, more so when hard', 'Heat treatment adds a step', 'Hardness, and whether it applies before or after machining'],
        ['Brass', 'Fastest of the group', 'Dear metal, short machine time', 'Alloy and any lead limit'],
        ['Aluminium', 'Fast', 'Light and quick to machine', 'Grade, and whether threads need steel inserts'],
        ['SS 410 and 17-4 PH', 'Like stainless, and can be hardened', 'Heat treatment and finishing after it', 'Final hardness and which faces are ground']
      ]
    },
    extra: {
      id: 'machining-cost-chart',
      wrap: true,
      title: 'Drawing Details That Add Machine Time',
      caption: 'General guidance for metal parts, drawn from published machining design guides.',
      columns: ['Feature', 'Easy to make', 'Slow and costly'],
      rows: [
        ['Inside corners of a pocket', 'Radius of at least a third of the depth', 'Sharp or tiny radii'],
        ['Pocket depth', 'Up to 3 or 4 times the cutter diameter', 'Deep and narrow'],
        ['Thread depth', '1.5 to 2 times the thread diameter', 'Deeper, which adds risk and little strength'],
        ['Drilled holes', 'Up to 10 times the diameter', 'Longer holes, which need special drills'],
        ['Surface finish', 'Ra 1.6 to 3.2 microns as machined', 'Ra 0.8 and finer'],
        ['General tolerance', 'ISO 2768 medium', '±0.01 mm on faces that touch nothing']
      ],
      note: 'One costly feature is fine if the part needs it. The savings come from removing the ones it does not need.'
    },
    enquiry: [
      'Shaft, drawing SH-21 rev A, SS 316, 25 mm h7 x 180 mm: 500 pcs, one release per quarter',
      'Manifold block, drawing MB-05 rev C, aluminium, 80 x 60 x 40 mm, 1/4" BSPP ports: 200 pcs',
      'Stud, M16 x 120 mm, SS 304, 40 mm thread at each end: 2,000 pcs',
      'Bush, brass, 30 mm outside dia. x 20 mm H7 bore x 35 mm: 1,000 pcs',
      'With each lot: report on the five marked dimensions, material certificate'
    ],
    price: [
      'Clampings: each time the part is turned over, time goes up and so does position error.',
      'Metal removed: a 0.5 kg part cut from a 2 kg block pays for 1.5 kg of chips and the time to make them.',
      'Special tools: an odd thread or radius may need a tool that has to be bought first.',
      'Tight limits: ±0.01 mm needs slower cuts and more measuring than ±0.05 mm.'
    ],
    problems: [
      ['Bore and outside are not on one centre', 'They were cut in two clampings', 'Put a concentricity limit on the drawing and ask for one clamping.'],
      ['A thin ring goes oval when released', 'It was squeezed in the chuck', 'Add wall, or ask for soft jaws and a light last cut.'],
      ['Parts pass at the shop and fail in your lab', 'Different temperature or datum', 'Agree on 20 °C and mark the datum faces.'],
      ['Size drifts through the lot', 'The tool is wearing', 'Ask for a check every fixed number of pieces.'],
      ['Edges cut hands and seals', 'No edge note on the drawing', 'Add "break edges 0.2 to 0.5 mm".']
    ],
    arrival: [
      'Let parts reach room temperature. A 100 mm aluminium part grows about 0.023 mm for every 10 °C.',
      'Measure the marked dimensions on parts from the first, middle and last box.',
      'Try threads with go/no-go gauges, not with a spare bolt.',
      'Check that mild steel parts are oiled and bagged before you shelve them.'
    ],
    faqs: [
      { q: 'How can I lower the price of a machined part?', a: 'Open up tolerances that do nothing, use standard thread and drill sizes, add radii to pocket corners, and design the part so that it is finished in one or two clampings. Then order a larger lot per set-up.' },
      { q: 'Do I need 5-axis machining?', a: 'Often not. If every feature can be reached in two clampings, a 3-axis machine with a fixture usually costs less. Ask for multi-axis work when faces meet at odd angles, or when features on several sides must line up closely.' },
      { q: 'When is a forging or casting better than machining from solid?', a: 'When most of the block would be cut away and the quantity runs into thousands. A forged or cast blank is then finished by CNC. The die or pattern costs money first, so ask for both prices.' }
    ]
  }
};
