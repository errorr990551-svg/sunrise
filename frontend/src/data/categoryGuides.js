// Buying-guide copy for each product category page.
export const categoryGuides = {
  'ss-nipples': {
    chartLabel: 'Which SS nipple do I need?',
    choose: [
      { title: 'Start with the space you have', text: 'Use a hex nipple when you have room for a spanner. Use a barrel nipple when the two fittings need distance between them. Use a close nipple when they must sit almost touching.' },
      { title: 'Match the thread before anything else', text: 'Most Indian water, air and steam lines use BSP. Imported and oil-and-gas equipment often uses NPT. The two look alike at 1/2" and 3/4" but do not seal together, so check the marking on the mating part.' },
      { title: 'Choose the grade by what touches it', text: 'SS 304 suits clean water, steam, air and food lines. Choose SS 316 for salt air, seawater, chlorides and chemical dosing. Choose an L grade (304L or 316L) if the nipple will be welded.' },
      { title: 'Choose the wall by pressure', text: 'Schedule 40 covers most utility lines. Threading removes metal from the wall, so step up to Schedule 80 for higher pressure, vibration or steam.' }
    ],
    faqs: [
      { q: 'What sizes do SS nipples come in?', a: 'Our SS pipe nipples run from 1/8" to 4" nominal bore, in Schedule 40 and Schedule 80. Hex nipples, which are machined from bar, run from 1/8" to 2". Lengths and special sizes are made to order.' },
      { q: 'Is a 1/2" nipple half an inch wide?', a: 'No. 1/2" is the nominal bore. The outside diameter of a 1/2" pipe nipple is 21.3 mm. Measure the outside of the thread and compare it with the size chart on this page.' },
      { q: 'How do I tell BSP from NPT?', a: 'Use a thread pitch gauge. BSP has a 55° thread angle and NPT has 60°. The threads per inch also differ in most sizes: a 1" BSP thread has 11 and a 1" NPT thread has 11.5. If you are not sure, send us the old part.' },
      { q: 'What standard covers stainless steel pipe nipples?', a: 'ASTM A733 covers welded and seamless pipe nipples in carbon steel and austenitic stainless steel. Threads follow ASME B1.20.1 for NPT, ISO 7-1 for taper BSP and ISO 228-1 for parallel BSP.' },
      { q: 'What decides the price of an SS nipple?', a: 'Size, length, wall thickness, grade and quantity. SS 316 costs more than SS 304 because it contains more nickel and 2 to 3% molybdenum. A Schedule 80 nipple weighs more than Schedule 40, so it costs more. Special threads and lengths add machining time. Send your size list for a current price.' },
      { q: 'What should I send for a quote?', a: 'Send the type, size, length, grade, schedule, thread standard and quantity. For example: "SS 316 barrel nipple, 1 inch, 100 mm long, Sch 40, BSPT both ends, 200 pieces." A photo or drawing also works.' },
      { q: 'How do I stop stainless threads from seizing?', a: 'Stainless threads can gall, which means they weld themselves together under friction. Clean the threads, use PTFE tape or a paste made for stainless, turn slowly by hand first and avoid power tools.' }
    ]
  },
  'ms-nipples': {
    chartLabel: 'Which MS nipple do I need?',
    choose: [
      { title: 'Black or galvanised', text: 'Black MS nipples suit oil, dry air, steam and lines that will be painted or welded. Galvanised (GI) nipples suit cold water and outdoor lines, because the zinc slows rust.' },
      { title: 'Pick the pipe class', text: 'IS 1239 pipe comes in light, medium and heavy class. Match the nipple to the class of the pipe it joins, and go heavier for steam and fire lines.' },
      { title: 'Know when to move to stainless', text: 'If a mild steel nipple rusts out within a year or two, the line is telling you to change the grade. An SS 304 nipple costs more once and saves repeated shutdowns.' }
    ],
    faqs: [
      { q: 'What is the difference between an MS nipple and a GI nipple?', a: 'Both are mild steel. A GI nipple has a zinc coating that slows rust, so it suits water and outdoor use. An uncoated nipple is called black MS and suits oil, dry air and lines you plan to weld or paint.' },
      { q: 'Can I weld a galvanised nipple?', a: 'It is better not to. Heating zinc gives off fumes that are harmful to breathe, and it burns off the coating at the joint. Order black MS nipples if the joint will be welded.' },
      { q: 'Can I join an MS nipple to a stainless steel fitting?', a: 'It works in dry lines. In wet lines the mild steel rusts faster where the two metals touch. Use an SS nipple with SS fittings when water is present.' },
      { q: 'Which threads are available?', a: 'MS nipples are threaded to BSP or NPT. BSP is the usual choice for IS 1239 pipework in India.' }
    ]
  },
  'brass-nipples': {
    chartLabel: 'Which brass nipple do I need?',
    choose: [
      { title: 'Use brass for water, air and gas', text: 'Brass resists corrosion in clean water, compressed air and fuel gas. It machines to a sharp thread and tightens easily without seizing.' },
      { title: 'Avoid brass with ammonia', text: 'Ammonia can crack brass under stress. Do not use brass on ammonia refrigeration or near fertiliser vapour. Choose stainless steel there.' },
      { title: 'Choose a finish for the job', text: 'Natural brass is fine inside panels and plant rooms. Nickel or chrome plating suits visible fittings and outdoor use.' }
    ],
    faqs: [
      { q: 'Is a brass nipple better than an SS nipple?', a: 'Brass is easier to tighten, does not seize and often costs less in small sizes. Stainless is stronger and handles heat, salt and chemicals better. For water, air and gauges, either works.' },
      { q: 'Can I connect a brass nipple to a stainless steel fitting?', a: 'Yes, in dry or clean-water lines. In salt water the brass corrodes faster because of the contact between the two metals.' },
      { q: 'Which brass grade do you machine?', a: 'We machine CW617N, CW614N and IS 319 brass or equivalent. The grade table on this page shows how they differ.' },
      { q: 'What sizes are available?', a: 'Brass nipples run from 1/8" to 2" in barrel, hex, close and reducing types, with BSP or NPT threads.' }
    ]
  },
  'ss-flanges': {
    chartLabel: 'Which SS flange do I need?',
    choose: [
      { title: 'Choose the type by the joint', text: 'Slip-on flanges are quick to fit and align. Weld neck flanges handle higher pressure, heat and bending. Socket weld and threaded flanges suit small-bore lines. Blind flanges close the end of a line.' },
      { title: 'Match the pressure class', text: 'Class 150 and Class 300 flanges have different bolt circles and cannot be bolted to each other. Check the class stamped on the flange you are joining.' },
      { title: 'Match the face and gasket', text: 'Raised face (RF) is the most common. Use flat face (FF) against cast-iron or plastic flanges. Ring joint (RTJ) is for high-pressure, high-temperature lines.' }
    ],
    faqs: [
      { q: 'What is the difference between Class 150 and Class 300 flanges?', a: 'Class 300 flanges are thicker, larger and carry higher pressure at the same temperature. The bolt circles differ, so the two classes do not bolt together.' },
      { q: 'Is Class 150 the same as 150 psi?', a: 'No. The class is a rating group, not a pressure. The safe pressure depends on the material and temperature, and is read from the ASME B16.5 tables.' },
      { q: 'What do I need to specify when ordering an SS flange?', a: 'Give the type, size, pressure class, face type, grade, quantity and, for weld neck and socket weld flanges, the pipe schedule. Example: "2 inch, Class 150, slip-on, RF, SS 316L, 20 pieces."' },
      { q: 'Which stainless grades are available?', a: 'Flanges are supplied in ASTM A182 F304, F304L, F316 and F316L, with a mill test certificate on request.' }
    ]
  },
  'ss-couplings': {
    chartLabel: 'Which SS coupling do I need?',
    choose: [
      { title: 'Full, half or reducing', text: 'A full coupling joins two pipes. A half coupling is welded to a tank or header to make a threaded outlet. A reducing coupling joins two different sizes.' },
      { title: 'Threaded or welded', text: 'Threaded couplings can be taken apart for maintenance. Socket weld couplings are permanent and leak less under vibration, steam and thermal cycling.' },
      { title: 'Coupling or nipple', text: 'A coupling has female threads and goes over the pipe. A nipple has male threads and goes into the fitting. Many joints need both.' }
    ],
    faqs: [
      { q: 'What is the difference between a coupling and a nipple?', a: 'A coupling has internal (female) threads and joins two male ends. A nipple has external (male) threads and joins two female fittings.' },
      { q: 'What is a half coupling used for?', a: 'One end is threaded or socketed and the other end is plain. The plain end is welded to a vessel, tank or pipe wall to create an outlet for a gauge, drain or branch line.' },
      { q: 'Which standard covers SS couplings?', a: 'Forged threaded and socket weld couplings follow ASME B16.11, usually in ASTM A182 material. Classes are 2000, 3000 and 6000 for threaded and 3000, 6000 and 9000 for socket weld.' },
      { q: 'Which threads are available?', a: 'Threaded couplings are made with BSP or NPT threads from 1/8" to 4". Tell us the thread on your pipe and we will match it.' }
    ]
  },
  'ss-ms-tubes': {
    chartLabel: 'Which tube do I need?',
    choose: [
      { title: 'Tube is sold by outside diameter', text: 'Tube is measured by its real outside diameter and wall thickness. Pipe is named by nominal bore. A 1" tube is 25.4 mm outside, while a 1" pipe is 33.4 mm outside.' },
      { title: 'Seamless or welded', text: 'Seamless tube suits pressure, heat and bending. Welded tube costs less, has an even wall and suits structure, furniture, railings and low-pressure lines.' },
      { title: 'Stainless or mild steel', text: 'Use stainless where the tube stays wet, touches food or stays visible. Use mild steel for frames and structures that will be painted or galvanised.' }
    ],
    faqs: [
      { q: 'What is the difference between pipe and tube?', a: 'Tube is specified by exact outside diameter and wall thickness. Pipe is specified by nominal bore and schedule. This is why a 1" pipe and a 1" tube do not match.' },
      { q: 'Which ASTM standard applies to SS tube?', a: 'ASTM A269 covers general-service tube, A213 covers boiler and heat-exchanger tube, A249 covers welded heat-exchanger tube and A554 covers welded mechanical and ornamental tube.' },
      { q: 'How do I calculate SS tube weight?', a: 'For SS 304 round tube: (outside diameter − wall) × wall × 0.02491 gives kg per metre, with both sizes in mm. A 25.4 mm tube with a 1.5 mm wall weighs about 0.89 kg per metre.' },
      { q: 'Can tubes be cut to length?', a: 'Yes. Standard length is 6 metres, and tubes can be cut to your size.' }
    ]
  },
  'ss-sheets-circles': {
    chartLabel: 'Which sheet or circle do I need?',
    choose: [
      { title: 'Choose the grade', text: 'SS 304 suits kitchens, food plants, tanks and indoor panels. SS 316 suits coastal sites, pharma and chemicals. Use an L grade for heavy welding.' },
      { title: 'Choose the finish', text: '2B is smooth and dull, and is the standard for fabrication. BA is bright. No. 4 is a brushed satin that hides fingerprints. No. 8 is a mirror finish.' },
      { title: 'Work out the weight first', text: 'Sheet is priced by weight. Multiply length and width in metres by thickness in mm and by 7.93 to get the weight of an SS 304 sheet in kg.' }
    ],
    faqs: [
      { q: 'How do I calculate the weight of an SS sheet?', a: 'Length (m) × width (m) × thickness (mm) × 7.93 gives the weight in kg for SS 304. A 1250 × 2500 mm sheet that is 2 mm thick weighs about 49.6 kg.' },
      { q: 'What is the difference between a sheet and a plate?', a: 'Sheet is thinner, usually up to 6 mm. Plate is thicker material. We supply sheet from 0.5 mm to 6 mm and plate from 6 mm to 50 mm.' },
      { q: 'What does 2B finish mean?', a: '2B is a cold-rolled, annealed and lightly rolled finish. It is smooth and slightly reflective, and it is the most common finish for tanks and fabricated parts.' },
      { q: 'What are SS circles used for?', a: 'SS circles are round blanks used for cookware, tank ends, covers and spun or deep-drawn parts. Give the diameter, thickness, grade and finish when you order.' }
    ]
  },
  'brass-parts': {
    chartLabel: 'Which brass part do I need?',
    choose: [
      { title: 'Choose the alloy by the process', text: 'CW614N cuts cleanly and suits fast CNC turning. CW617N suits parts that are forged and then machined. IS 319 is the common Indian grade for turned parts.' },
      { title: 'Send a drawing or a sample', text: 'A drawing with dimensions, threads and tolerances gives the most accurate quote. If you only have the part, send a sample and we will measure it.' },
      { title: 'Decide on plating early', text: 'Nickel, tin and chrome plating add a few microns to each surface. Mark plated threads and close fits on the drawing so the size is allowed for.' }
    ],
    faqs: [
      { q: 'Why is brass used for turned parts?', a: 'Brass cuts cleanly at high speed, holds fine threads, conducts electricity and resists corrosion in water. This keeps the cost per piece low for fittings, terminals and inserts.' },
      { q: 'Which brass grade should I choose?', a: 'Choose CW614N or IS 319 for turned parts and CW617N for forged fittings. If the part touches drinking water, tell us which rule applies so that lead content can be checked.' },
      { q: 'What file formats can I send?', a: 'Send a PDF, DWG, DXF or STEP file, or a physical sample. Include the material, finish and quantity.' },
      { q: 'Do you make small batches?', a: 'Yes. We make prototypes and small lots as well as bulk orders. The price per piece falls as quantity goes up, because set-up time is shared.' }
    ]
  },
  'custom-manufacturing': {
    chartLabel: 'Which process fits my part?',
    choose: [
      { title: 'Flat and folded parts', text: 'Laser cutting and bending suit brackets, panels and enclosures. There is no tooling cost, so they work well for small and medium runs.' },
      { title: 'High-volume parts', text: 'Press components need a die, which costs more at the start. The price per piece then drops sharply, so pressing suits large repeat orders.' },
      { title: 'Prove it before you scale it', text: 'Order a prototype first. Fixing a hole position on one sample is cheap. Fixing it on 5,000 pieces is not.' }
    ],
    faqs: [
      { q: 'What do you need to quote a custom part?', a: 'Send a drawing (PDF, DWG, DXF or STEP), the material and grade, quantity, finish and any critical tolerances. A sample works if you have no drawing.' },
      { q: 'Which materials do you work with?', a: 'Stainless steel, mild steel, brass and aluminium.' },
      { q: 'How can I reduce the cost of a fabricated part?', a: 'Use one sheet thickness across the part, keep bend radii the same, avoid tight tolerances where they do not matter and choose standard hole sizes.' },
      { q: 'What tolerance applies if my drawing does not state one?', a: 'Many drawings refer to ISO 2768-m for general dimensions. The table on this page shows those limits. Tell us the class you want, and mark critical features separately.' }
    ]
  },
  'cnc-machining-services': {
    chartLabel: 'Which machining process do I need?',
    choose: [
      { title: 'Round parts', text: 'CNC turning suits shafts, bushes, nipples and threaded fittings. The part spins and the tool cuts, so round shapes are fast and accurate.' },
      { title: 'Flat and pocketed parts', text: 'CNC milling and VMC machining suit blocks, plates, slots, pockets and hole patterns.' },
      { title: 'Complex shapes', text: 'Multi-axis machining reaches several faces in one set-up. It costs more per hour but saves re-clamping and keeps features aligned.' }
    ],
    faqs: [
      { q: 'What is the difference between CNC turning and CNC milling?', a: 'In turning, the part rotates against a fixed tool, which suits round shapes. In milling, the tool rotates against a fixed part, which suits flat faces, pockets and slots.' },
      { q: 'What tolerance can CNC machining hold?', a: 'We typically hold ±0.02 mm on suitable features. For everything else, ISO 2768 medium is a common reference, and its limits are in the table on this page.' },
      { q: 'Which materials can you machine?', a: 'Stainless steel 304 and 316, mild steel, alloy steel, brass and aluminium.' },
      { q: 'Can you make one piece?', a: 'Yes. We make single prototypes, small lots and bulk runs. One-off parts cost more per piece because set-up time is not shared.' }
    ]
  }
};

// Four cards and a quote checklist for each family of products.
const threaded = {
  cards: [
    { title: 'Clean, gauged threads', text: 'BSPT, BSPP and NPT threads are cut on CNC lathes and checked with Go/No-Go gauges.' },
    { title: 'Grade matched to the duty', text: 'Tell us the fluid, temperature and location, and we will suggest a grade instead of guessing.' },
    { title: 'Your length, your thread', text: 'Special lengths, mixed BSP and NPT ends and heavier walls are made to your drawing or sample.' },
    { title: 'Threads protected in transit', text: 'Threads are capped or sleeved before packing so they arrive without dents.' }
  ],
  checklist: ['Type and size', 'Length', 'Thread standard at each end (BSPT, BSPP or NPT)', 'Grade and schedule or wall thickness', 'Quantity and delivery city', 'Whether you need a test certificate']
};
const flanges = {
  cards: [
    { title: 'Drilled to ASME B16.5', text: 'Bolt circle, hole count and outside diameter follow the class you order, so the flange lines up on site.' },
    { title: 'Faces to suit your gasket', text: 'Raised face and flat face are standard. RTJ is available on request.' },
    { title: 'Bore matched to your pipe', text: 'Give the pipe schedule and weld neck or socket weld bores are machined to match.' },
    { title: 'Paperwork on request', text: 'Mill test certificates can be supplied with your order.' }
  ],
  checklist: ['Flange type and size', 'Pressure class', 'Face type (RF, FF or RTJ)', 'Grade', 'Pipe schedule', 'Quantity and delivery city']
};
const stock = {
  cards: [
    { title: 'Cut to your size', text: 'Order full lengths and sheets, or have them cut to the size your job needs.' },
    { title: 'Grade you can check', text: 'A mill test certificate showing the chemical and mechanical results is available on request.' },
    { title: 'Finish to suit the job', text: 'Choose a mill finish for fabrication, or satin and mirror for visible work.' },
    { title: 'One order, one supplier', text: 'Combine tubes, sheets, fittings and machined parts in the same enquiry.' }
  ],
  checklist: ['Grade', 'Thickness or wall, and outside size', 'Length or cut size', 'Finish', 'Quantity in kg, metres or pieces', 'Delivery city']
};
const machined = {
  cards: [
    { title: 'Made to your drawing', text: 'Send a PDF, DWG, DXF or STEP file, or a physical sample that we can measure.' },
    { title: 'Prototype first', text: 'Order a prototype and check it before you commit to a full batch.' },
    { title: 'Checked before dispatch', text: 'Threads and critical dimensions are measured before parts leave the floor.' },
    { title: 'Material and finish together', text: 'Raw material, machining and finishing are handled in one order.' }
  ],
  checklist: ['Drawing or sample', 'Material and grade', 'Critical dimensions and tolerances', 'Surface finish or plating', 'Quantity', 'Delivery city and target date']
};
const families = {
  'ss-nipples': threaded, 'ms-nipples': threaded, 'brass-nipples': threaded, 'ss-couplings': threaded,
  'ss-flanges': flanges, 'ss-ms-tubes': stock, 'ss-sheets-circles': stock,
  'brass-parts': machined, 'custom-manufacturing': machined, 'cnc-machining-services': machined
};
export const familyFor = (categorySlug) => families[categorySlug] || machined;
export const isThreadedFamily = (categorySlug) => families[categorySlug] === threaded;
