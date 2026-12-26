// Engineering reference tables shown on product and category pages.
// Dimensions are nominal values from the published standards named in each caption.
// Weights are calculated from those dimensions, not weighed.

const DENSITY_304 = 7.93; // g/cm3
const DENSITY_MS = 7.85;

const tubeWeight = (od, wall, density) => ((Math.PI * wall * (od - wall) * density) / 1000).toFixed(2);

// NPS, DN, outside diameter, Sch 40S wall, Sch 80S wall, NPT threads/inch, BSP threads/inch, BSP major diameter
const PIPE = [
  ['1/8"', 6, 10.3, 1.73, 2.41, 27, 28, 9.728],
  ['1/4"', 8, 13.7, 2.24, 3.02, 18, 19, 13.157],
  ['3/8"', 10, 17.1, 2.31, 3.2, 18, 19, 16.662],
  ['1/2"', 15, 21.3, 2.77, 3.73, 14, 14, 20.955],
  ['3/4"', 20, 26.7, 2.87, 3.91, 14, 14, 26.441],
  ['1"', 25, 33.4, 3.38, 4.55, 11.5, 11, 33.249],
  ['1-1/4"', 32, 42.2, 3.56, 4.85, 11.5, 11, 41.91],
  ['1-1/2"', 40, 48.3, 3.68, 5.08, 11.5, 11, 47.803],
  ['2"', 50, 60.3, 3.91, 5.54, 11.5, 11, 59.614],
  ['2-1/2"', 65, 73.0, 5.16, 7.01, 8, 11, 75.184],
  ['3"', 80, 88.9, 5.49, 7.62, 8, 11, 87.884],
  ['4"', 100, 114.3, 6.02, 8.56, 8, 11, 113.03]
];

const pipeSizes = {
  id: 'size-chart',
  title: 'SS Pipe Nipple Size and Weight Chart (Sch 40 and Sch 80)',
  caption: 'Pipe outside diameter and wall thickness to ASME B36.19M. Weight is calculated for SS 304 plain pipe, before threading.',
  columns: ['Size (NPS)', 'DN', 'Outside dia. (mm)', 'Sch 40 wall (mm)', 'Sch 40 weight (kg/m)', 'Sch 80 wall (mm)', 'Sch 80 weight (kg/m)'],
  rows: PIPE.map(([nps, dn, od, w40, w80]) => [
    nps, dn, od.toFixed(1), w40.toFixed(2), tubeWeight(od, w40, DENSITY_304), w80.toFixed(2), tubeWeight(od, w80, DENSITY_304)
  ]),
  note: 'To estimate the weight of one nipple, multiply kg/m by its length in metres. Example: a 1" Sch 40 nipple 100 mm long weighs about 0.25 kg. SS 316 is under 1% heavier.'
};

const threads = {
  id: 'thread-chart',
  title: 'BSP and NPT Thread Chart',
  caption: 'BSP to ISO 7-1 and ISO 228-1 (55° thread angle). NPT to ASME B1.20.1 (60° thread angle).',
  columns: ['Size', 'BSP threads per inch', 'BSP major dia. (mm)', 'NPT threads per inch', 'Pipe outside dia. (mm)'],
  rows: PIPE.map(([nps, , od, , , npt, bsp, bspDia]) => [nps, bsp, bspDia.toFixed(2), npt, od.toFixed(1)]),
  note: 'At 1/2" and 3/4" both threads have 14 threads per inch, so the wrong part can start to screw in and still leak. The thread angles are different, so never mix them.'
};

const closeLengths = {
  id: 'close-nipple-lengths',
  title: 'Close Nipple Length Chart',
  caption: 'Nominal close nipple lengths to ASTM A733.',
  columns: ['Size (NPS)', 'Length (inch)', 'Length (mm)'],
  rows: [
    ['1/8"', '3/4"', '19'], ['1/4"', '7/8"', '22'], ['3/8"', '1"', '25'], ['1/2"', '1-1/8"', '29'],
    ['3/4"', '1-3/8"', '35'], ['1"', '1-1/2"', '38'], ['1-1/4"', '1-5/8"', '41'], ['1-1/2"', '1-3/4"', '44'],
    ['2"', '2"', '51'], ['2-1/2"', '2-1/2"', '64'], ['3"', '2-5/8"', '67'], ['4"', '2-7/8"', '73']
  ],
  note: 'BSP close nipples are often ordered to a different length. Give the length you need with your enquiry.'
};

const grades = {
  id: 'grade-chart',
  title: 'SS 304, 304L, 316 and 316L Composition and Strength',
  caption: 'Main elements and minimum room-temperature strength for pipe grades to ASTM A312.',
  columns: ['Grade', 'Chromium %', 'Nickel %', 'Molybdenum %', 'Carbon % (max)', 'Tensile (MPa, min)', 'Yield (MPa, min)'],
  rows: [
    ['SS 304', '18.0 – 20.0', '8.0 – 11.0', 'None', '0.08', '515', '205'],
    ['SS 304L', '18.0 – 20.0', '8.0 – 13.0', 'None', '0.035', '485', '170'],
    ['SS 316', '16.0 – 18.0', '10.0 – 14.0', '2.0 – 3.0', '0.08', '515', '205'],
    ['SS 316L', '16.0 – 18.0', '10.0 – 14.0', '2.0 – 3.0', '0.035', '485', '170']
  ],
  note: 'The 2–3% molybdenum in SS 316 is what helps it resist chlorides and salt air. Bar, sheet and forging standards allow slightly different limits.'
};

const MS_MEDIUM = [
  ['1/2"', 15, 21.3, 2.6], ['3/4"', 20, 26.9, 2.6], ['1"', 25, 33.7, 3.2], ['1-1/4"', 32, 42.4, 3.2],
  ['1-1/2"', 40, 48.3, 3.2], ['2"', 50, 60.3, 3.6], ['2-1/2"', 65, 76.1, 3.6], ['3"', 80, 88.9, 4.0], ['4"', 100, 114.3, 4.5]
];
const msPipe = {
  id: 'ms-size-chart',
  title: 'MS Pipe Nipple Size and Weight Chart (Medium Class)',
  caption: 'Nominal pipe dimensions to IS 1239 Part 1, medium class. Weight is calculated for plain black pipe.',
  columns: ['Size (NB)', 'DN', 'Outside dia. (mm)', 'Wall (mm)', 'Weight (kg/m)'],
  rows: MS_MEDIUM.map(([nps, dn, od, wall]) => [nps, dn, od.toFixed(1), wall.toFixed(1), tubeWeight(od, wall, DENSITY_MS)]),
  note: 'Galvanised nipples weigh a little more because of the zinc coating. Ask for heavy class if your line needs a thicker wall.'
};

// NPS, class 150: OD, bolt circle, holes, bolt; class 300: OD, bolt circle, holes, bolt
const FLANGE = [
  ['1/2"', 90, 60.3, 4, '1/2"', 95, 66.7, 4, '1/2"'],
  ['3/4"', 100, 69.9, 4, '1/2"', 115, 82.6, 4, '5/8"'],
  ['1"', 110, 79.4, 4, '1/2"', 125, 88.9, 4, '5/8"'],
  ['1-1/4"', 115, 88.9, 4, '1/2"', 135, 98.4, 4, '5/8"'],
  ['1-1/2"', 125, 98.4, 4, '1/2"', 155, 114.3, 4, '3/4"'],
  ['2"', 150, 120.7, 4, '5/8"', 165, 127.0, 8, '5/8"'],
  ['2-1/2"', 180, 139.7, 4, '5/8"', 190, 149.2, 8, '3/4"'],
  ['3"', 190, 152.4, 4, '5/8"', 210, 168.3, 8, '3/4"'],
  ['4"', 230, 190.5, 8, '5/8"', 255, 200.0, 8, '3/4"'],
  ['6"', 280, 241.3, 8, '3/4"', 320, 269.9, 12, '3/4"'],
  ['8"', 345, 298.5, 8, '3/4"', 380, 330.2, 12, '7/8"'],
  ['10"', 405, 362.0, 12, '7/8"', 445, 387.4, 16, '1"'],
  ['12"', 485, 431.8, 12, '7/8"', 520, 450.8, 16, '1-1/8"']
];
const flangeTable = (cls, offset) => ({
  id: `class-${cls}-flange-chart`,
  title: `Class ${cls} Flange Dimension Chart`,
  caption: `Outside diameter and drilling to ASME B16.5, Class ${cls}.`,
  columns: ['Size (NPS)', 'Outside dia. (mm)', 'Bolt circle (mm)', 'Bolt holes', 'Bolt size'],
  rows: FLANGE.map((r) => [r[0], r[offset], r[offset + 1].toFixed(1), r[offset + 2], r[offset + 3]]),
  note: `Class ${cls === 150 ? '300' : '150'} flanges use different drilling, so the two classes do not bolt together.`
});
const flange150 = flangeTable(150, 1);
const flange300 = flangeTable(300, 5);

const SHEET_THICKNESS = [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12];
const sheetWeights = {
  id: 'sheet-weight-chart',
  title: 'SS Sheet and Plate Weight Chart',
  caption: 'Calculated weight for SS 304 (density 7.93 g/cm³) at nominal thickness.',
  columns: ['Thickness (mm)', 'Weight (kg/m²)', '1000 × 2000 mm sheet (kg)', '1250 × 2500 mm sheet (kg)', '1500 × 3000 mm sheet (kg)'],
  rows: SHEET_THICKNESS.map((t) => [t, (t * DENSITY_304).toFixed(2), (t * DENSITY_304 * 2).toFixed(1), (t * DENSITY_304 * 3.125).toFixed(1), (t * DENSITY_304 * 4.5).toFixed(1)]),
  note: 'Formula: length (m) × width (m) × thickness (mm) × 7.93 = weight in kg. Use 7.98 for SS 316.'
};

const circleWeights = {
  id: 'circle-weight-chart',
  title: 'SS Circle Weight Chart',
  caption: 'Calculated weight of one SS 304 circle (density 7.93 g/cm³) in kg.',
  columns: ['Diameter (mm)', '0.8 mm', '1 mm', '1.5 mm', '2 mm', '3 mm'],
  rows: [100, 200, 300, 400, 500, 600, 800, 1000, 1200].map((d) => [d, ...[0.8, 1, 1.5, 2, 3].map((t) => ((Math.PI / 4) * d * d * t * DENSITY_304 * 1e-6).toFixed(2))]),
  note: 'Formula: diameter (mm)² × thickness (mm) × 0.00000623 = weight in kg.'
};

const TUBE_OD = [12.7, 19.05, 25.4, 31.75, 38.1, 50.8, 63.5, 76.2, 101.6];
const roundTube = (label, density, id) => ({
  id,
  title: `${label} Round Tube Weight Chart (kg per metre)`,
  caption: `Calculated weight for ${label} tube at nominal size (density ${density} g/cm³).`,
  columns: ['Outside dia. (mm)', '1.0 mm wall', '1.2 mm wall', '1.5 mm wall', '2.0 mm wall', '3.0 mm wall'],
  rows: TUBE_OD.map((od) => [od, ...[1, 1.2, 1.5, 2, 3].map((w) => tubeWeight(od, w, density))]),
  note: `Formula: (outside dia. − wall) × wall × ${((Math.PI * density) / 1000).toFixed(5)} = kg per metre, with both sizes in mm.`
});
const boxTube = (label, density, id, sizes) => ({
  id,
  title: `${label} Tube Weight Chart (kg per metre)`,
  caption: `Calculated weight at nominal size with square corners (density ${density} g/cm³).`,
  columns: ['Size (mm)', '1.2 mm wall', '1.5 mm wall', '2.0 mm wall', '3.0 mm wall'],
  rows: sizes.map(([a, b]) => [`${a} × ${b}`, ...[1.2, 1.5, 2, 3].map((w) => ((2 * w * (a + b - 2 * w) * density) / 1000).toFixed(2))]),
  note: 'Real tube has rounded corners, so it weighs slightly less than these figures.'
});
const SQUARES = [20, 25, 32, 38, 40, 50, 60, 75, 80, 100].map((s) => [s, s]);
const RECTANGLES = [[40, 20], [50, 25], [60, 40], [80, 40], [96, 48], [100, 50], [120, 60], [150, 50]];

const brassGrades = {
  id: 'brass-grade-chart',
  title: 'Brass Grades for Machined Parts',
  caption: 'Nominal composition of common free-cutting and forging brasses.',
  columns: ['Grade', 'Copper %', 'Lead %', 'Zinc', 'Best for'],
  rows: [
    ['CW614N (CuZn39Pb3)', '57 – 59', 'About 3', 'Balance', 'Fast turning, threads, small precision parts'],
    ['CW617N (CuZn40Pb2)', '57 – 59', 'About 2', 'Balance', 'Hot-forged and machined fittings and valves'],
    ['IS 319 Type I', '56 – 59', '2.0 – 3.5', 'Balance', 'General turned parts to Indian Standard']
  ],
  note: 'These brasses contain lead. For drinking-water parts, tell us which rule applies in your market so the right alloy is quoted.'
};

const tolerances = {
  id: 'tolerance-chart',
  title: 'General Tolerance Chart (ISO 2768-1)',
  caption: 'Permitted variation for linear dimensions when a drawing gives no tolerance.',
  columns: ['Nominal size (mm)', 'Fine (f)', 'Medium (m)', 'Coarse (c)'],
  rows: [
    ['0.5 to 3', '±0.05', '±0.1', '±0.2'], ['Over 3 to 6', '±0.05', '±0.1', '±0.3'], ['Over 6 to 30', '±0.1', '±0.2', '±0.5'],
    ['Over 30 to 120', '±0.15', '±0.3', '±0.8'], ['Over 120 to 400', '±0.2', '±0.5', '±1.2'], ['Over 400 to 1000', '±0.3', '±0.8', '±2']
  ],
  note: 'Mark tighter limits only on the features that need them. It keeps the part affordable.'
};

const byProduct = {
  'ss-barrel-nipple': [pipeSizes, threads],
  'ss-hex-nipple': [threads, grades],
  'ss-close-nipple': [closeLengths, threads],
  'ss-reducing-nipple': [threads, grades],
  'ss-hex-reducing-nipple': [threads],
  'ss-threaded-pipe-nipple': [pipeSizes, threads],
  'ss-long-nipple': [pipeSizes],
  'ss-hose-nipple': [threads],
  'ss-welded-nipple': [pipeSizes, grades],
  'ss-316-nipple': [grades, pipeSizes],
  'ss-304-nipple': [grades, pipeSizes],
  'ss-bsp-nipple': [threads, pipeSizes],
  'ss-npt-nipple': [threads, pipeSizes],
  'ms-barrel-nipple': [msPipe, threads],
  'ms-close-nipple': [msPipe, closeLengths],
  'ms-hex-nipple': [threads],
  'ms-reducing-nipple': [threads],
  'ss-socket-weld-coupling': [pipeSizes, grades],
  'ss-welded-coupling': [pipeSizes, grades],
  'ss-square-tube': [boxTube('SS 304 Square', DENSITY_304, 'square-tube-weight-chart', SQUARES)],
  'ss-rectangular-tube': [boxTube('SS 304 Rectangular', DENSITY_304, 'rectangular-tube-weight-chart', RECTANGLES)],
  'ms-square-tube': [boxTube('MS Square', DENSITY_MS, 'square-tube-weight-chart', SQUARES)],
  'ms-rectangular-tube': [boxTube('MS Rectangular', DENSITY_MS, 'rectangular-tube-weight-chart', RECTANGLES)],
  'ms-round-tube': [roundTube('MS', DENSITY_MS, 'tube-weight-chart')],
  'ss-capillary-tube': [grades],
  'ss-circle': [circleWeights],
  'ss-shim-sheet': [grades],
  'ss-perforated-sheet': [grades],
  'ss-304-sheet': [sheetWeights, grades],
  'ss-316-sheet': [sheetWeights, grades],
  'brass-fittings': [threads, brassGrades],
  'cnc-thread-cutting': [threads],
  'surface-finishing-polishing': []
};

const byCategory = {
  'ss-nipples': [pipeSizes, threads, grades],
  'ms-nipples': [msPipe, threads],
  'brass-nipples': [threads, brassGrades],
  'ss-flanges': [flange150, flange300, grades],
  'ss-couplings': [threads, grades],
  'ss-ms-tubes': [roundTube('SS 304', DENSITY_304, 'tube-weight-chart'), roundTube('MS', DENSITY_MS, 'ms-tube-weight-chart')],
  'ss-sheets-circles': [sheetWeights, circleWeights, grades],
  'brass-parts': [brassGrades, tolerances],
  'custom-manufacturing': [tolerances],
  'cnc-machining-services': [tolerances, threads]
};

const productDefault = {
  'ss-nipples': [threads],
  'brass-nipples': [threads, brassGrades],
  'ss-flanges': [flange150, flange300],
  'ss-couplings': [threads, grades],
  'ss-ms-tubes': [roundTube('SS 304', DENSITY_304, 'tube-weight-chart'), grades],
  'ss-sheets-circles': [sheetWeights],
  'brass-parts': [brassGrades],
  'custom-manufacturing': [tolerances],
  'cnc-machining-services': [tolerances]
};

export const tablesForProduct = (product) => byProduct[product.slug] || productDefault[product.categorySlug] || [];
export const tablesForCategory = (categorySlug) => byCategory[categorySlug] || [];
