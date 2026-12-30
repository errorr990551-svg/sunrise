// Planning tables for large orders: weights per 100 pieces, pieces per tonne, fits and counts.
// Weights are calculated from nominal sizes. Standard dimensions name their source in the caption.

export const DENSITY = { ss304: 7.93, ss316: 7.98, ms: 7.85, brass: 8.47, aluminium: 2.71, copper: 8.94 };

const ringKg = (od, wall, density) => (Math.PI * wall * (od - wall) * density) / 1000; // kg per metre
const boxKg = (a, b, wall, density) => (2 * wall * (a + b - 2 * wall) * density) / 1000;
const kg = (value) => (value >= 100 ? value.toFixed(0) : value.toFixed(1));
const table = (id, title, caption, columns, rows, note) => ({ id, title, caption, columns, rows, note });

// size: outside dia., Sch 10S, 40S, 80S, 160 and XXS walls, NPT threads per inch, BSP threads per inch
const PIPE = {
  '1/8"': [10.3, 1.24, 1.73, 2.41, null, null, 27, 28],
  '1/4"': [13.7, 1.65, 2.24, 3.02, null, null, 18, 19],
  '3/8"': [17.1, 1.65, 2.31, 3.2, null, null, 18, 19],
  '1/2"': [21.3, 2.11, 2.77, 3.73, 4.78, 7.47, 14, 14],
  '3/4"': [26.7, 2.11, 2.87, 3.91, 5.56, 7.82, 14, 14],
  '1"': [33.4, 2.77, 3.38, 4.55, 6.35, 9.09, 11.5, 11],
  '1-1/4"': [42.2, 2.77, 3.56, 4.85, 6.35, 9.7, 11.5, 11],
  '1-1/2"': [48.3, 2.77, 3.68, 5.08, 7.14, 10.15, 11.5, 11],
  '2"': [60.3, 2.77, 3.91, 5.54, 8.74, 11.07, 11.5, 11],
  '2-1/2"': [73.0, 3.05, 5.16, 7.01, 9.53, 14.02, 8, 11],
  '3"': [88.9, 3.05, 5.49, 7.62, 11.13, 15.24, 8, 11],
  '4"': [114.3, 3.05, 6.02, 8.56, 13.49, 17.12, 8, 11],
  '6"': [168.3, 3.4, 7.11, 10.97], '8"': [219.1, 3.76, 8.18, 12.7], '10"': [273.0, 4.19, 9.27, 12.7], '12"': [323.8, 4.57, 9.53, 12.7]
};
const COMMON = ['1/4"', '3/8"', '1/2"', '3/4"', '1"', '1-1/4"', '1-1/2"', '2"', '3"', '4"'];
const nptDepth = (tpi) => (0.8 * 25.4) / tpi;
const bspDepth = (tpi) => (0.640327 * 25.4) / tpi;

// IS 1239 Part 1: outside dia., light, medium and heavy walls
const MS = {
  '1/2"': [21.3, 2.0, 2.6, 3.2], '3/4"': [26.9, 2.3, 2.6, 3.2], '1"': [33.7, 2.6, 3.2, 4.0], '1-1/4"': [42.4, 2.6, 3.2, 4.0],
  '1-1/2"': [48.3, 2.9, 3.2, 4.0], '2"': [60.3, 2.9, 3.6, 4.5], '2-1/2"': [76.1, 3.2, 3.6, 4.5], '3"': [88.9, 3.2, 4.0, 4.8], '4"': [114.3, 3.6, 4.5, 5.4]
};

const nippleWeights = (id, title, lengths, density, material) => table(
  id, title,
  `Calculated for ${material} Sch 40 pipe before threading. Finished nipples weigh slightly less.`,
  ['Size (NPS)', ...lengths.map((l) => `${l} mm long (kg)`)],
  COMMON.map((s) => [s, ...lengths.map((l) => kg(ringKg(PIPE[s][0], PIPE[s][2], density) * l / 10))]),
  'Add the weight of cartons and pallets when you book a truck.'
);

const barrelWeights = nippleWeights('weight-per-100', 'Weight of 100 SS Barrel Nipples (Sch 40)', [50, 75, 100, 150, 200], DENSITY.ss304, 'SS 304');
const longWeights = nippleWeights('weight-per-100', 'Weight of 100 SS Long Nipples (Sch 40)', [250, 300, 450, 600], DENSITY.ss304, 'SS 304');

const CLOSE = { '1/4"': 22, '3/8"': 25, '1/2"': 29, '3/4"': 35, '1"': 38, '1-1/4"': 41, '1-1/2"': 44, '2"': 51, '3"': 67, '4"': 73 };
const closeWeights = table(
  'weight-per-100', 'Upper Weight Limit for 100 SS Close Nipples',
  'Calculated for SS 304 plain pipe at ASTM A733 close lengths. Threading removes metal along the whole piece, so real weight is clearly lower.',
  ['Size (NPS)', 'Length (mm)', 'Sch 40, 100 pcs (kg)', 'Sch 80, 100 pcs (kg)'],
  COMMON.map((s) => [s, CLOSE[s], kg(ringKg(PIPE[s][0], PIPE[s][2], DENSITY.ss304) * CLOSE[s] / 10), kg(ringKg(PIPE[s][0], PIPE[s][3], DENSITY.ss304) * CLOSE[s] / 10)]),
  'Use it to plan cartons, not to check a delivery.'
);

const piecesPer100kg = (id, title, density, material) => table(
  id, title, `Calculated for ${material} nipples 100 mm long, before threading.`,
  ['Size (NPS)', 'Sch 40 (pcs)', 'Sch 80 (pcs)'],
  COMMON.map((s) => [s, ...[2, 3].map((i) => Math.floor(1000 / ringKg(PIPE[s][0], PIPE[s][i], density)))]),
  'Prices quoted per kg and per piece are easy to compare with this table.'
);

const scheduleWalls = table(
  'schedule-wall-chart', 'Pipe Wall by Schedule (mm)',
  'Wall thickness to ASME B36.10M and B36.19M.',
  ['Size (NPS)', 'Outside dia.', 'Sch 10S', 'Sch 40', 'Sch 80', 'Sch 160', 'XXS'],
  ['1/2"', '3/4"', '1"', '1-1/4"', '1-1/2"', '2"', '2-1/2"', '3"', '4"'].map((s) => [s, PIPE[s][0].toFixed(1), ...PIPE[s].slice(1, 6).map((w) => w.toFixed(2))]),
  'Sch 10S is for welded ends. It is too thin for a standard pipe thread.'
);

const wallLeft = (id, name, depth, tpiIndex, standard) => table(
  id, `Wall Left Under the ${name} Thread`,
  `Calculated: nominal pipe wall minus thread depth to ${standard}. Pipe tolerance is not included.`,
  ['Size (NPS)', 'Thread depth (mm)', 'Sch 40 wall left (mm)', 'Sch 80 wall left (mm)'],
  ['1/8"', ...COMMON].map((s) => {
    const d = depth(PIPE[s][tpiIndex]);
    return [s, d.toFixed(2), (PIPE[s][2] - d).toFixed(2), (PIPE[s][3] - d).toFixed(2)];
  }),
  'This is why threaded lines with pressure, steam or vibration usually move up to Sch 80.'
);
const wallLeftNpt = wallLeft('wall-under-npt', 'NPT', nptDepth, 6, 'ASME B1.20.1');
const wallLeftBsp = wallLeft('wall-under-bsp', 'BSP', bspDepth, 7, 'ISO 7-1');

const nptEngagement = table(
  'npt-engagement', 'How Far an NPT Joint Screws In',
  'Hand-tight engagement (L1) and effective thread length (L2) to ASME B1.20.1, converted to mm.',
  ['Size (NPS)', 'Hand-tight, L1 (mm)', 'Effective thread, L2 (mm)'],
  [['1/8"', 4.1, 6.7], ['1/4"', 5.8, 10.2], ['3/8"', 6.1, 10.4], ['1/2"', 8.1, 13.6], ['3/4"', 8.6, 13.9], ['1"', 10.2, 17.3], ['1-1/4"', 10.7, 18.0],
    ['1-1/2"', 10.7, 18.4], ['2"', 11.1, 19.2], ['2-1/2"', 17.3, 28.9], ['3"', 19.5, 30.5], ['4"', 21.4, 33.0]].map(([s, a, b]) => [s, a.toFixed(1), b.toFixed(1)]),
  'Take the engagement at both ends off the face-to-face gap when you work out nipple length.'
);

const PAIRS = [['1/2"', '1/4"'], ['3/4"', '1/2"'], ['1"', '1/2"'], ['1"', '3/4"'], ['1-1/4"', '1"'], ['1-1/2"', '1"'], ['2"', '1"'], ['2"', '1-1/2"'], ['3"', '2"'], ['4"', '3"']];
const speedUp = (id, title, caption, pairs, bore) => table(
  id, title, caption,
  ['Step', 'Larger bore (mm)', 'Smaller bore (mm)', 'Flow speed in the smaller end'],
  pairs.map(([a, b]) => [`${a} to ${b}`, bore(a).toFixed(1), bore(b).toFixed(1), `${((bore(a) / bore(b)) ** 2).toFixed(1)} times faster`]),
  'Fast flow brings noise, pressure loss and wear. Ask your engineer before using a step above three times.'
);
const ssSpeed = speedUp('flow-speed-chart', 'What Each Size Step Does to Flow', 'Calculated from Sch 40 bores at the same flow rate.', PAIRS, (s) => PIPE[s][0] - 2 * PIPE[s][2]);
const msSpeed = speedUp('flow-speed-chart', 'What Each Size Step Does to Flow', 'Calculated from IS 1239 medium-class bores at the same flow rate.', PAIRS.filter(([a, b]) => MS[a] && MS[b]), (s) => MS[s][0] - 2 * MS[s][2]);

const BSP_DIA = [['1/8"', 9.728], ['1/4"', 13.157], ['3/8"', 16.662], ['1/2"', 20.955], ['3/4"', 26.441], ['1"', 33.249], ['1-1/4"', 41.91], ['1-1/2"', 47.803], ['2"', 59.614]];
const hexBar = (id, density, material) => table(
  id, `${material.replace('Mild steel', 'Mild Steel')} Hex Bar Weight and the Thread It Can Carry`,
  `Calculated for solid ${material.replace(/^(Mild|Brass)/, (word) => word.toLowerCase())} hexagon bar (density ${density} g/cm³).`,
  ['Hex across flats (mm)', 'Weight (kg/m)', 'Largest BSP male thread that fits inside'],
  [11, 14, 17, 19, 22, 27, 30, 36, 41, 46, 50, 60, 65].map((af) => [af, ((Math.sqrt(3) / 2) * af * af * density / 1000).toFixed(2), BSP_DIA.filter(([, d]) => d < af).pop()[0]]),
  'The next bar size up adds weight to every piece, so confirm the hex before you order thousands.'
);

const hoseSizes = table(
  'hose-size-chart', 'Hose Bore and BSP Thread Sizes Compared',
  'Hose bore is the inch size converted to mm. Thread diameters are to ISO 228-1.',
  ['Nominal size', 'Hose bore (mm)', 'BSP thread outside dia. (mm)', 'Water at 1.5 m/s (litres/min)'],
  [['1/4"', 6.35], ['3/8"', 9.53], ['1/2"', 12.7], ['3/4"', 19.05], ['1"', 25.4], ['1-1/4"', 31.75], ['1-1/2"', 38.1], ['2"', 50.8]]
    .map(([s, d]) => [s, d.toFixed(1), BSP_DIA.find(([n]) => n === s)[1].toFixed(1), kg((Math.PI / 4) * d * d * 1.5 * 0.06)]),
  'The tail bore is smaller than the hose bore, so real flow is a little lower.'
);

const msHeavyWeights = table(
  'weight-per-100', 'Weight of 100 MS Barrel Nipples, 100 mm Long',
  'Calculated from IS 1239 Part 1 dimensions for black pipe, before threading.',
  ['Size (NB)', 'Light class (kg)', 'Medium class (kg)', 'Heavy class (kg)'],
  Object.entries(MS).map(([s, [od, ...walls]]) => [s, ...walls.map((w) => kg(ringKg(od, w, DENSITY.ms) * 10))]),
  'Weigh a sample of ten and compare it with the class you paid for.'
);
const msWallLeft = table(
  'wall-under-bsp', 'Wall Left Under the Thread, by Pipe Class',
  'Calculated: IS 1239 Part 1 nominal wall minus BSP thread depth.',
  ['Size (NB)', 'Light (mm)', 'Medium (mm)', 'Heavy (mm)'],
  Object.entries(MS).map(([s, [, ...walls]]) => [s, ...walls.map((w) => (w - bspDepth(PIPE[s][7])).toFixed(2))]),
  'A close nipple has no plain section, so this thin wall runs along the whole piece.'
);

// NPS: class 150 OD, bolt circle, holes, bolt, stud length; class 300 OD, bolt circle, holes, bolt, stud length; raised face dia.; class 150 blind thickness, hole dia.
const FLANGE = {
  '1/2"': [90, 60.3, 4, '1/2"', '2-1/4"', 95, 66.7, 4, '1/2"', '2-1/2"', 34.9, 9.6, 16],
  '3/4"': [100, 69.9, 4, '1/2"', '2-1/2"', 115, 82.6, 4, '5/8"', '3"', 42.9, 11.2, 16],
  '1"': [110, 79.4, 4, '1/2"', '2-1/2"', 125, 88.9, 4, '5/8"', '3"', 50.8, 12.7, 16],
  '1-1/2"': [125, 98.4, 4, '1/2"', '2-3/4"', 155, 114.3, 4, '3/4"', '3-1/2"', 73.0, 15.9, 16],
  '2"': [150, 120.7, 4, '5/8"', '3-1/4"', 165, 127.0, 8, '5/8"', '3-1/2"', 92.1, 17.5, 19],
  '3"': [190, 152.4, 4, '5/8"', '3-1/2"', 210, 168.3, 8, '3/4"', '4-1/4"', 127.0, 22.3, 19],
  '4"': [230, 190.5, 8, '5/8"', '3-1/2"', 255, 200.0, 8, '3/4"', '4-1/2"', 157.2, 22.3, 19],
  '6"': [280, 241.3, 8, '3/4"', '4"', 320, 269.9, 12, '3/4"', '4-3/4"', 215.9, 23.9, 22],
  '8"': [345, 298.5, 8, '3/4"', '4-1/4"', 380, 330.2, 12, '7/8"', '5-1/2"', 269.9, 27.0, 22],
  '10"': [405, 362.0, 12, '7/8"', '4-1/2"', 445, 387.4, 16, '1"', '6-1/4"', 323.8, 28.6, 26],
  '12"': [485, 431.8, 12, '7/8"', '4-3/4"', 520, 450.8, 16, '1-1/8"', '6-3/4"', 381.0, 30.2, 26]
};
const boltSets = table(
  'bolt-set-chart', 'Studs to Order for 100 Raised-Face Joints',
  'Stud size, length and number of holes to ASME B16.5. Two nuts per stud.',
  ['Size (NPS)', 'Class 150 stud', 'Class 150 studs', 'Class 300 stud', 'Class 300 studs'],
  Object.entries(FLANGE).map(([s, f]) => [s, `${f[3]} × ${f[4]}`, f[2] * 100, `${f[8]} × ${f[9]}`, f[7] * 100]),
  'Order one gasket per joint and a few percent spare. Check stud length if your gasket is thicker than usual.'
);
const flangeBores = table(
  'flange-bore-chart', 'Weld Neck Bore to Match Each Pipe Schedule (mm)',
  'Calculated pipe inside diameter from ASME B36.19M sizes.',
  ['Size (NPS)', 'Sch 10S bore', 'Sch 40S bore', 'Sch 80S bore'],
  Object.keys(FLANGE).map((s) => [s, ...[1, 2, 3].map((i) => (PIPE[s][0] - 2 * PIPE[s][i]).toFixed(1))]),
  'One order line, one schedule. A mismatch leaves a step at the weld root.'
);
const blindWeights = table(
  'blind-weight-chart', 'Class 150 Blind Flange Weight',
  'Calculated for SS 304 at ASME B16.5 minimum thickness with a 2 mm raised face and bolt holes removed. Real flanges are often heavier.',
  ['Size (NPS)', 'Outside dia. (mm)', 'Thickness (mm)', 'One piece (kg)', '25 pieces (kg)'],
  Object.entries(FLANGE).map(([s, f]) => {
    const one = (Math.PI / 4) * ((f[0] ** 2 - f[2] * f[12] ** 2) * f[11] + f[10] ** 2 * 2) * DENSITY.ss304 * 1e-6;
    return [s, f[0], f[11].toFixed(1), one.toFixed(1), (one * 25).toFixed(0)];
  }),
  'Plan lifting for 8" and above. One piece is already too heavy for one person to place safely.'
);
const socketFlange = table(
  'socket-flange-chart', 'Pipe and Bore Sizes for Socket Weld Flanges (mm)',
  'Pipe sizes to ASME B36.19M. Pull the pipe back about 1.6 mm from the bottom before welding.',
  ['Size (NPS)', 'Pipe outside dia.', 'Sch 40S bore', 'Sch 80S bore'],
  ['1/2"', '3/4"', '1"', '1-1/4"', '1-1/2"', '2"'].map((s) => [s, PIPE[s][0].toFixed(1), (PIPE[s][0] - 2 * PIPE[s][2]).toFixed(1), (PIPE[s][0] - 2 * PIPE[s][3]).toFixed(1)]),
  'If your list goes above 2", compare slip-on or weld neck flanges for those sizes.'
);
const threadedFlange = table(
  'threaded-flange-chart', 'Class 150 Threaded Flange: Drilling and Threads',
  'Drilling to ASME B16.5. Threads per inch to ASME B1.20.1 (NPT) and ISO 7-1 (BSPT).',
  ['Size (NPS)', 'Outside dia. (mm)', 'Bolt circle (mm)', 'Holes', 'NPT threads per inch', 'BSPT threads per inch'],
  ['1/2"', '3/4"', '1"', '1-1/2"', '2"', '3"', '4"'].map((s) => [s, FLANGE[s][0], FLANGE[s][1].toFixed(1), FLANGE[s][2], PIPE[s][6], PIPE[s][7]]),
  'At 1/2" and 3/4" the thread count is the same, so write NPT or BSPT on the order and on the box.'
);
const stubEnds = table(
  'stub-end-chart', 'Stub End Sizes to Order With Lap Joint Flanges (mm)',
  'Long pattern to ASME B16.9 and short pattern to MSS SP-43.',
  ['Size (NPS)', 'Lap diameter', 'Long pattern length', 'Short pattern length'],
  [['1/2"', 35, 76, 51], ['3/4"', 43, 76, 51], ['1"', 51, 102, 51], ['1-1/2"', 73, 102, 51], ['2"', 92, 152, 64], ['3"', 127, 152, 64], ['4"', 157, 152, 76], ['6"', 216, 203, 89], ['8"', 270, 203, 102], ['10"', 324, 254, 127], ['12"', 381, 254, 152]],
  'Count one stub end for every lap joint flange.'
);
const orificeCounts = table(
  'orifice-count-chart', 'Parts to Count for 10 Orifice Flange Pairs (Class 300)',
  'Counts from Class 300 drilling. Taps assume two per flange, with one per flange in use.',
  ['Size (NPS)', 'Flanges', 'Studs', 'Nuts', 'Gaskets', 'Plates', 'Tap plugs'],
  ['1"', '1-1/2"', '2"', '3"', '4"', '6"', '8"'].map((s) => [s, 20, FLANGE[s][7] * 10, FLANGE[s][7] * 20, 20, 10, 20]),
  'Studs are longer than on a normal joint because a plate and two gaskets sit between the flanges.'
);
const reducingFlange = table(
  'reducing-flange-chart', 'Common Class 150 Reducing Flange Sizes',
  'Drilling follows the larger size to ASME B16.5. Bore follows the smaller pipe.',
  ['Flange × bore', 'Outside dia. (mm)', 'Bolt circle (mm)', 'Holes', 'Smaller pipe outside dia. (mm)'],
  [['2"', '1"'], ['3"', '1-1/2"'], ['3"', '2"'], ['4"', '2"'], ['4"', '3"'], ['6"', '3"'], ['6"', '4"'], ['8"', '4"'], ['8"', '6"'], ['10"', '8"']]
    .map(([a, b]) => [`${a} × ${b}`, FLANGE[a][0], FLANGE[a][1].toFixed(1), FLANGE[a][2], PIPE[b][0].toFixed(1)]),
  'Write the flange size first and the bore size second, as shown.'
);

const classMatch = table(
  'class-match-chart', 'Forged Fitting Class and the Pipe It Matches',
  'Pipe wall used for rating fittings in ASME B16.11.',
  ['Class', 'Threaded fitting', 'Socket weld fitting'],
  [['2000', 'Sch 80 / XS', 'Not made'], ['3000', 'Sch 160', 'Sch 80 / XS'], ['6000', 'XXS', 'Sch 160'], ['9000', 'Not made', 'XXS']],
  'Read the column for your end type. The same class number does not mean the same pipe.'
);
const COUPLING = [['1/4"', 35, 19, 25], ['3/8"', 38, 22, 32], ['1/2"', 48, 28, 38], ['3/4"', 51, 35, 44], ['1"', 60, 44, 57], ['1-1/4"', 67, 57, 64], ['1-1/2"', 79, 64, 76], ['2"', 86, 76, 92], ['2-1/2"', 92, 92, 108], ['3"', 108, 108, 127], ['4"', 121, 140, 159]];
const couplingSizes = table(
  'coupling-size-chart', 'Forged Threaded Coupling Sizes (mm)',
  'End-to-end length and outside diameter to ASME B16.11.',
  ['Size (NPS)', 'Length', 'Class 3000 outside dia.', 'Class 6000 outside dia.'],
  COUPLING, 'Bar-machined couplings can be shorter and slimmer, so compare drawings before you swap one for the other.'
);
const halfCouplings = table(
  'half-coupling-chart', 'Half Coupling Sizes for Tank and Header Drawings (mm)',
  'Half of the full coupling length in ASME B16.11, with the matching outside diameters.',
  ['Size (NPS)', 'Length', 'Class 3000 outside dia.', 'Class 6000 outside dia.'],
  COUPLING.map(([s, l, a, b]) => [s, l / 2, a, b]), 'The outside diameter sets the hole or saddle you cut in the tank wall.'
);
const socketDepth = table(
  'socket-depth-chart', 'Socket Depth and Pipe Match',
  'Minimum socket depth to ASME B16.11. Pipe outside diameter to ASME B36.19M.',
  ['Size (NPS)', 'Pipe outside dia. (mm)', 'Minimum socket depth (mm)', 'Sch 80 wall (mm)'],
  [['1/2"', 9.5], ['3/4"', 12.5], ['1"', 12.5], ['1-1/4"', 12.5], ['1-1/2"', 12.5], ['2"', 16], ['3"', 16], ['4"', 19]].map(([s, d]) => [s, PIPE[s][0].toFixed(1), d.toFixed(1), PIPE[s][3].toFixed(2)]),
  'Class 3000 pairs with Sch 80 pipe in socket weld form.'
);

const perTonne = (id, title, columns, rows, material) => table(
  id, title, `Calculated for 6 m lengths of ${material} at nominal size.`, columns, rows,
  'Real walls vary within tolerance, so treat the count as a guide and agree the billing weight first.'
);
const pcs = (kgPerMetre) => Math.round(1000 / (kgPerMetre * 6));
const roundPerTonne = (density, material, sizes, walls) => perTonne('lengths-per-tonne', `${material} Round Tube: 6 m Lengths per Tonne`, ['Outside dia. (mm)', ...walls.map((w) => `${w} mm wall`)],
  sizes.map((od) => [od, ...walls.map((w) => pcs(ringKg(od, w, density)))]), material);
const boxPerTonne = (density, material, name, sizes, walls) => perTonne('lengths-per-tonne', `${material} ${name} Tube: 6 m Lengths per Tonne`, ['Size (mm)', ...walls.map((w) => `${w} mm wall`)],
  sizes.map(([a, b]) => [`${a} × ${b}`, ...walls.map((w) => pcs(boxKg(a, b, w, density)))]), material);

const seamlessSizes = table(
  'instrument-tube-chart', 'Common Tube Sizes in Inch and Metric',
  'Calculated for SS 316L seamless tube at average wall (density 7.98 g/cm³).',
  ['Outside dia.', 'Outside dia. (mm)', 'Wall (mm)', 'Bore (mm)', 'Weight per 100 m (kg)'],
  [['1/4"', 6.35, 0.89], ['3/8"', 9.53, 1.24], ['1/2"', 12.7, 1.24], ['1/2"', 12.7, 1.65], ['3/4"', 19.05, 1.65], ['1"', 25.4, 2.11], ['1-1/2"', 38.1, 2.77]]
    .map(([s, od, w]) => [s, od, w.toFixed(2), (od - 2 * w).toFixed(2), kg(ringKg(od, w, DENSITY.ss316) * 100)]),
  'If you order on minimum wall, expect the tube to weigh more than this.'
);
const bwgChart = table(
  'bwg-chart', 'BWG Tube Gauge to Millimetres',
  'Birmingham Wire Gauge walls used on heat-exchanger tube, with calculated weight for 25.4 mm SS 304 tube.',
  ['BWG', 'Wall (mm)', 'Weight of 25.4 mm tube (kg/m)'],
  [['22', 0.71], ['20', 0.89], ['18', 1.24], ['16', 1.65], ['14', 2.11], ['12', 2.77]].map(([g, w]) => [g, w.toFixed(2), ringKg(25.4, w, DENSITY.ss304).toFixed(2)]),
  'Sheet gauges use other numbers. Write the wall in millimetres next to the gauge.'
);
const capillary = table(
  'capillary-chart', 'Capillary Tube Weight and Bore Volume',
  'Calculated for SS 316L (density 7.98 g/cm³) at nominal size.',
  ['Outside dia. (mm)', 'Bore (mm)', 'Weight (g/m)', 'Metres per kg', 'Bore volume (ml per 100 m)'],
  [[0.8, 0.4], [1.0, 0.5], [1.6, 0.5], [1.6, 0.8], [2.0, 1.0], [3.0, 1.5], [3.2, 1.6]].map(([od, id]) => {
    const g = (Math.PI / 4) * (od * od - id * id) * DENSITY.ss316;
    return [od.toFixed(1), id.toFixed(1), g.toFixed(1), (1000 / g).toFixed(0), ((Math.PI / 4) * id * id * 100).toFixed(1)];
  }),
  'Weigh a coil and divide by grams per metre to check its length.'
);
const polishArea = table(
  'polish-area-chart', 'Polished Surface on Common Railing Tubes',
  'Calculated for SS 304 round tube with a 1.5 mm wall.',
  ['Outside dia. (mm)', 'Outside surface per 100 m (m²)', 'Weight per 100 m (kg)', '6 m lengths for 100 m'],
  [12.7, 19.05, 25.4, 38.1, 50.8, 63.5, 76.2].map((od) => [od, ((Math.PI * od) / 10).toFixed(1), kg(ringKg(od, 1.5, DENSITY.ss304) * 100), 17]),
  'Polishing cost follows surface, while metal cost follows weight. Thin, large tube carries more polishing per kg.'
);

const SHEETS = [[1000, 2000], [1250, 2500], [1500, 3000]];
const sheetsPerTonne = (density, material) => table(
  'sheets-per-tonne', `${material} Sheets per Tonne`,
  `Calculated at nominal thickness (density ${density} g/cm³).`,
  ['Thickness (mm)', ...SHEETS.map(([a, b]) => `${a} × ${b} mm`)],
  [0.5, 0.8, 1, 1.2, 1.5, 2, 3, 4, 5, 6].map((t) => [t, ...SHEETS.map(([a, b]) => ((1000 / (a * b * 1e-6 * t * density))).toFixed(1))]),
  'Fractions show how much of a tonne is left over when you order whole sheets.'
);
const sheet316 = table(
  'sheet-weight-chart', 'SS 316 Sheet Weight Chart',
  'Calculated for SS 316 and 316L (density 7.98 g/cm³) at nominal thickness.',
  ['Thickness (mm)', 'Weight (kg/m²)', ...SHEETS.map(([a, b]) => `${a} × ${b} mm sheet (kg)`)],
  [0.8, 1, 1.2, 1.5, 2, 3, 4, 5, 6].map((t) => [t, (t * 7.98).toFixed(2), ...SHEETS.map(([a, b]) => (a * b * 1e-6 * t * 7.98).toFixed(1))]),
  'Formula: length (m) × width (m) × thickness (mm) × 7.98 = weight in kg.'
);
const perforated = table(
  'open-area-chart', 'Open Area and Weight of Perforated SS Sheet',
  'Round holes at 60° stagger. Open area % = 90.69 × hole² ÷ pitch². Weight is for 1.5 mm SS 304.',
  ['Hole (mm)', 'Pitch (mm)', 'Open area (%)', 'Weight (kg/m²)'],
  [[1.5, 3], [2, 3.5], [3, 5], [4, 6], [5, 8], [6, 9], [8, 12], [10, 15], [12, 18]].map(([d, p]) => {
    const open = (90.69 * d * d) / (p * p);
    return [d, p, open.toFixed(1), (1.5 * DENSITY.ss304 * (1 - open / 100)).toFixed(2)];
  }),
  'Plain borders reduce the open area of a finished sheet. Mark the margin on your drawing.'
);
const circlesPer100 = table(
  'circles-per-100kg', 'SS Circles per 100 kg',
  'Calculated for SS 304 at nominal size.',
  ['Diameter (mm)', '0.6 mm', '0.8 mm', '1.0 mm', '1.2 mm', '1.5 mm'],
  [150, 200, 250, 300, 350, 400, 500].map((d) => [d, ...[0.6, 0.8, 1, 1.2, 1.5].map((t) => Math.floor(100 / ((Math.PI / 4) * d * d * t * DENSITY.ss304 * 1e-6)))]),
  'Compare the count in each bundle with this table when you buy by weight.'
);
const chequered = table(
  'chequered-weight-chart', 'Minimum Weight of SS Chequered Plate',
  'Calculated from the base thickness of SS 304. The raised pattern adds to these figures.',
  ['Base thickness (mm)', 'Weight (kg/m²)', '1250 × 2500 mm (kg)', '1500 × 3000 mm (kg)'],
  [2, 2.5, 3, 4, 5, 6].map((t) => [t, (t * DENSITY.ss304).toFixed(1), (t * DENSITY.ss304 * 3.125).toFixed(0), (t * DENSITY.ss304 * 4.5).toFixed(0)]),
  'Ask for the actual weight per sheet, because each pattern height is different.'
);
const plateWeights = table(
  'plate-weight-chart', 'SS Plate Weight for Lifting and Transport',
  'Calculated for SS 304 at nominal thickness.',
  ['Thickness (mm)', 'Weight (kg/m²)', '1500 × 3000 mm (kg)', '1500 × 6000 mm (kg)'],
  [6, 8, 10, 12, 16, 20, 25, 32, 40, 50].map((t) => [t, (t * DENSITY.ss304).toFixed(1), (t * DENSITY.ss304 * 4.5).toFixed(0), (t * DENSITY.ss304 * 9).toFixed(0)]),
  'Compare the last column with your crane limit before you choose full plates.'
);
const coilMetres = table(
  'coil-length-chart', 'Metres of SS Strip in One Tonne',
  'Calculated for SS 304 at nominal thickness.',
  ['Thickness (mm)', '50 mm wide', '100 mm wide', '150 mm wide', '300 mm wide', '1250 mm wide'],
  [0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 3].map((t) => [t, ...[50, 100, 150, 300, 1250].map((w) => Math.round(1e6 / (w * t * DENSITY.ss304)))]),
  'Divide by your cut length to estimate pieces per tonne, then take off start and end scrap.'
);
const shimArea = table(
  'shim-coverage-chart', 'Area Covered by 1 kg of SS Shim',
  'Calculated for SS 304 at nominal thickness.',
  ['Thickness (mm)', 'Area per kg (m²)', 'Length per kg at 150 mm wide (m)', 'Length per kg at 300 mm wide (m)'],
  [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.5].map((t) => {
    const area = 1 / (t * DENSITY.ss304);
    return [t.toFixed(2), area.toFixed(2), (area / 0.15).toFixed(1), (area / 0.3).toFixed(1)];
  }),
  'Order by area first, then turn it into kilograms.'
);
const claddingCount = table(
  'cladding-count-chart', 'Sheets Needed for 100 m² of Cladding',
  'Calculated with a 10% allowance for cutting and rounded up. Weight is for 1.2 mm SS 304.',
  ['Sheet size (mm)', 'Area (m²)', 'Sheets for 100 m²', 'Weight per sheet (kg)'],
  [[1000, 2000], [1220, 2440], [1220, 3050], [1250, 2500], [1500, 3000]].map(([a, b]) => {
    const area = a * b * 1e-6;
    return [`${a} × ${b}`, area.toFixed(2), Math.ceil(110 / area), (area * 1.2 * DENSITY.ss304).toFixed(1)];
  }),
  'Panels with one grain direction waste more. Use your own panel layout before you confirm.'
);

const brassBar = table(
  'brass-bar-chart', 'Brass Bar Weight (kg per metre)',
  'Calculated for solid bar at 8.47 g/cm³, the usual figure for CW614N.',
  ['Size (mm)', 'Round bar', 'Hex bar (across flats)', 'Square bar'],
  [6, 8, 10, 12, 14, 17, 20, 22, 25, 30, 36, 40, 50].map((d) => [d, ...[Math.PI / 4, Math.sqrt(3) / 2, 1].map((k) => (k * d * d * DENSITY.brass / 1000).toFixed(3))]),
  'Compare bar weight with finished part weight to see how much becomes swarf.'
);
const fits = table(
  'fit-chart', 'Common Hole and Shaft Limits (microns)',
  'Limits to ISO 286-2. 1 micron is 0.001 mm.',
  ['Nominal size (mm)', 'Hole H7', 'Shaft h6', 'Shaft h7', 'Shaft g6'],
  [['Up to 3', 6, 10, 2], ['Over 3 to 6', 8, 12, 4], ['Over 6 to 10', 9, 15, 5], ['Over 10 to 18', 11, 18, 6], ['Over 18 to 30', 13, 21, 7], ['Over 30 to 50', 16, 25, 9], ['Over 50 to 80', 19, 30, 10], ['Over 80 to 120', 22, 35, 12]]
    .map(([s, it6, it7, g]) => [s, `0 / +${it7}`, `0 / −${it6}`, `0 / −${it7}`, `−${g} / −${g + it6}`]),
  'H7 with g6 gives a close running fit. H7 with h6 gives a sliding location fit.'
);
const nuts = table(
  'brass-nut-chart', 'DIN 934 and ISO 4032 Nut Sizes Compared (mm)',
  'Width across flats and maximum height from the two standards.',
  ['Thread', 'DIN 934 across flats', 'ISO 4032 across flats', 'DIN 934 height', 'ISO 4032 height'],
  [['M3', 5.5, 5.5, 2.4, 2.4], ['M4', 7, 7, 3.2, 3.2], ['M5', 8, 8, 4, 4.7], ['M6', 10, 10, 5, 5.2], ['M8', 13, 13, 6.5, 6.8], ['M10', 17, 16, 8, 8.4], ['M12', 19, 18, 10, 10.8], ['M16', 24, 24, 13, 14.8], ['M20', 30, 30, 16, 18], ['M24', 36, 36, 19, 21.5]],
  'M10 and M12 are the sizes that cause wrong orders.'
);
const washers = table(
  'washer-weight-chart', 'Brass Washer Sizes and Weight per 1,000',
  'Dimensions to DIN 125 Form A. Weight is calculated for brass at 8.47 g/cm³.',
  ['Bolt', 'Inside dia. (mm)', 'Outside dia. (mm)', 'Thickness (mm)', '1,000 pcs (kg)', 'Pieces per kg'],
  [['M3', 3.2, 7, 0.5], ['M4', 4.3, 9, 0.8], ['M5', 5.3, 10, 1], ['M6', 6.4, 12, 1.6], ['M8', 8.4, 16, 1.6], ['M10', 10.5, 20, 2], ['M12', 13, 24, 2.5], ['M16', 17, 30, 3], ['M20', 21, 37, 3]]
    .map(([m, d, D, t]) => {
      const w = (Math.PI / 4) * (D * D - d * d) * t * DENSITY.brass * 1e-3;
      return [m, d, D, t, w.toFixed(2), Math.round(1000 / w)];
    }),
  'Real thickness varies within tolerance, so weigh 100 pieces from your own lot before counting cartons.'
);
const glandThreads = table(
  'gland-thread-chart', 'Metric and PG Gland Threads Compared',
  'Metric gland threads have a 1.5 mm pitch. PG sizes follow DIN 40430.',
  ['PG size', 'PG thread outside dia. (mm)', 'PG threads per inch', 'Nearest metric size', 'Difference (mm)'],
  [['PG 7', 12.5, 20, 12], ['PG 9', 15.2, 18, 16], ['PG 11', 18.6, 18, 20], ['PG 13.5', 20.4, 18, 20], ['PG 16', 22.5, 18, 25], ['PG 21', 28.3, 16, 32], ['PG 29', 37, 16, 40], ['PG 36', 47, 16, 50], ['PG 48', 59.3, 16, 63]]
    .map(([p, d, t, m]) => [p, d, t, `M${m} × 1.5`, Math.abs(m - d).toFixed(1)]),
  'PG 13.5 and M20 differ by 0.4 mm and are easy to mix up, but they do not fit each other.'
);
const conductivity = table(
  'conductivity-chart', 'How Well Terminal Metals Conduct',
  'Typical values at 20°C, compared with annealed copper (100% IACS).',
  ['Metal', 'Conductivity (% IACS)', 'Area needed to match 10 mm² copper (mm²)'],
  [['Electrolytic copper', 100], ['Brass CW614N', 28], ['Brass CW617N', 27]].map(([m, c]) => [m, c === 100 ? '100' : `About ${c}`, (1000 / c).toFixed(0)]),
  'This compares resistance only. Test temperature rise in your own terminal before you approve it.'
);

const metricThreads = table(
  'metric-thread-chart', 'Metric Threads: Pitch, Tapping Drill and Clearance Hole',
  'Coarse pitch to ISO 261 with the usual tapping drill. Clearance holes are the medium series in ISO 273.',
  ['Thread', 'Coarse pitch (mm)', 'Tapping drill (mm)', 'Clearance hole (mm)'],
  [['M3', '0.5', 2.5, 3.4], ['M4', '0.7', 3.3, 4.5], ['M5', '0.8', 4.2, 5.5], ['M6', '1.0', 5, 6.6], ['M8', '1.25', 6.8, 9], ['M10', '1.5', 8.5, 11], ['M12', '1.75', 10.2, 13.5], ['M16', '2.0', 14, 17.5], ['M20', '2.5', 17.5, 22], ['M24', '3.0', 21, 26], ['M30', '3.5', 26.5, 33]],
  'State the pitch if you want a fine thread. The drill size changes with it.'
);
const fastenerStrength = table(
  'fastener-strength-chart', 'Fastener Strength Classes',
  'Minimum values from ISO 3506-1 for stainless steel and ISO 898-1 for carbon steel.',
  ['Class', 'Material', 'Tensile strength (MPa)', '0.2% proof or yield (MPa)'],
  [['A2-70', 'SS 304 type, cold worked', 700, 450], ['A4-70', 'SS 316 type, cold worked', 700, 450], ['A4-80', 'SS 316 type, high strength', 800, 600], ['4.6', 'Carbon steel', 400, 240], ['8.8 (up to M16)', 'Carbon steel, quenched and tempered', 800, 640]],
  'Parts machined from soft annealed bar will not reach A2-70 or A4-80. Say so on the drawing if you need it.'
);
const sampling = table(
  'sampling-chart', 'How Many Parts to Check in Each Lot',
  'Single sampling, normal inspection, general level II from ISO 2859-1 (IS 2500 Part 1).',
  ['Lot size', 'Check', 'AQL 1.0: accept / reject', 'AQL 2.5: accept / reject'],
  [['151 to 280', 32, '1 / 2 (check 50)', '2 / 3'], ['281 to 500', 50, '1 / 2', '3 / 4'], ['501 to 1,200', 80, '2 / 3', '5 / 6'], ['1,201 to 3,200', 125, '3 / 4', '7 / 8'], ['3,201 to 10,000', 200, '5 / 6', '10 / 11'], ['10,001 to 35,000', 315, '7 / 8', '14 / 15']],
  'AQL is the reject level you agree with the supplier. Pick a lower one for threads and safety parts.'
);
const materialWeights = table(
  'material-weight-chart', 'Sheet Weight by Material (kg/m²)',
  'Calculated at nominal thickness.',
  ['Thickness (mm)', 'Mild steel', 'Stainless steel 304', 'Aluminium', 'Brass'],
  [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map((t) => [t, ...[DENSITY.ms, DENSITY.ss304, DENSITY.aluminium, DENSITY.brass].map((d) => (t * d).toFixed(1))]),
  'Multiply by the area of the flat blank, not the finished part, to include cutting waste.'
);
const toolSpread = table(
  'tool-cost-chart', 'How a ₹1,00,000 Press Tool Spreads Over Quantity',
  'Simple division for illustration. This is not a price for a tool.',
  ['Pieces made', 'Tool cost per piece'],
  [1000, 5000, 10000, 25000, 50000, 100000].map((n) => [n.toLocaleString('en-IN'), `₹${(100000 / n).toFixed(n > 10000 ? 2 : 0)}`]),
  'Add the running cost per piece, then compare the total with a laser-cut price for the same part.'
);
const weldMetal = table(
  'fillet-weld-chart', 'Fillet Weld Size and Weld Metal',
  'Calculated for an equal-leg fillet weld with a flat face. Throat = 0.707 × leg. Weight is for steel at 7.85 g/cm³.',
  ['Leg (mm)', 'Throat (mm)', 'Weld metal (kg per 10 m)'],
  [3, 4, 5, 6, 8, 10, 12].map((z) => [z, (0.7071 * z).toFixed(1), ((z * z / 2) * 7.85 / 100).toFixed(2)]),
  'Doubling the leg needs four times the weld metal. Over-size welds add cost and heat without need.'
);
const roughness = table(
  'roughness-chart', 'Surface Roughness Grades',
  'ISO roughness grade numbers with their Ra values.',
  ['Grade', 'Ra (microns)', 'Typical way to reach it'],
  [['N3', 0.1, 'Lapping or fine mirror polishing'], ['N4', 0.2, 'Fine polishing'], ['N5', 0.4, 'Polishing or fine grinding'], ['N6', 0.8, 'Grinding or fine belt finish'], ['N7', 1.6, 'Fine turning or milling'], ['N8', 3.2, 'Normal machining'], ['N9', 6.3, 'Rough machining']],
  'Hygienic equipment is often specified at Ra 0.8 or lower. Follow your own product specification.'
);

const BOX_SQ = [20, 25, 40, 50, 60, 80, 100].map((s) => [s, s]);
const BOX_RECT = [[40, 20], [50, 25], [60, 40], [80, 40], [100, 50], [120, 60]];

export const bulkTables = {
  'ss-barrel-nipple': [barrelWeights],
  'ss-hex-nipple': [hexBar('hex-bar-chart', DENSITY.ss304, 'SS 304')],
  'ss-close-nipple': [closeWeights],
  'ss-reducing-nipple': [ssSpeed],
  'ss-threaded-pipe-nipple': [scheduleWalls],
  'ss-long-nipple': [longWeights],
  'ss-hose-nipple': [hoseSizes],
  'ss-welded-nipple': [scheduleWalls],
  'ss-316-nipple': [piecesPer100kg('pieces-per-100kg', 'SS 316 Nipples per 100 kg', DENSITY.ss316, 'SS 316')],
  'ss-304-nipple': [piecesPer100kg('pieces-per-100kg', 'SS 304 Nipples per 100 kg', DENSITY.ss304, 'SS 304')],
  'ss-bsp-nipple': [wallLeftBsp],
  'ss-npt-nipple': [nptEngagement, wallLeftNpt],
  'ms-barrel-nipple': [msHeavyWeights],
  'ms-hex-nipple': [hexBar('hex-bar-chart', DENSITY.ms, 'Mild steel')],
  'ms-close-nipple': [msWallLeft],
  'ms-reducing-nipple': [msSpeed],
  'brass-barrel-nipple': [brassBar],
  'brass-hex-nipple': [hexBar('hex-bar-chart', DENSITY.brass, 'Brass')],
  'brass-reducing-nipple': [hexBar('hex-bar-chart', DENSITY.brass, 'Brass')],
  'ss-slip-on-flange': [boltSets],
  'ss-weld-neck-flange': [flangeBores],
  'ss-blind-flange': [blindWeights],
  'ss-socket-weld-flange': [socketFlange],
  'ss-threaded-flange': [threadedFlange],
  'ss-lap-joint-flange': [stubEnds],
  'ss-orifice-flange': [orificeCounts],
  'ss-long-weld-neck-flange': [],
  'ss-reducing-flange': [reducingFlange],
  'ss-full-coupling': [nptEngagement],
  'ss-half-coupling': [halfCouplings],
  'ss-reducing-coupling': [ssSpeed],
  'ss-threaded-coupling': [couplingSizes, classMatch],
  'ss-socket-weld-coupling': [socketDepth, classMatch],
  'ss-hex-coupling': [hexBar('hex-bar-chart', DENSITY.ss316, 'SS 316')],
  'ss-welded-coupling': [scheduleWalls],
  'ss-forged-coupling': [classMatch, couplingSizes],
  'ss-round-tube': [roundPerTonne(DENSITY.ss304, 'SS 304', [12.7, 19.05, 25.4, 31.75, 38.1, 50.8, 63.5, 76.2, 101.6], [1, 1.2, 1.5, 2])],
  'ss-square-tube': [boxPerTonne(DENSITY.ss304, 'SS 304', 'Square', BOX_SQ, [1.2, 1.5, 2, 3])],
  'ss-rectangular-tube': [boxPerTonne(DENSITY.ss304, 'SS 304', 'Rectangular', BOX_RECT, [1.2, 1.5, 2, 3])],
  'ss-seamless-tube': [seamlessSizes],
  'ss-welded-tube': [bwgChart],
  'ss-capillary-tube': [capillary],
  'ss-mirror-polished-tube': [polishArea],
  'ms-round-tube': [roundPerTonne(DENSITY.ms, 'MS', [21.3, 26.9, 33.7, 42.4, 48.3, 60.3, 76.1, 88.9, 114.3], [2.6, 3.2, 4, 4.5])],
  'ms-square-tube': [boxPerTonne(DENSITY.ms, 'MS', 'Square', BOX_SQ, [2, 2.6, 3.2, 4])],
  'ms-rectangular-tube': [boxPerTonne(DENSITY.ms, 'MS', 'Rectangular', BOX_RECT, [2, 2.6, 3.2, 4])],
  'ss-304-sheet': [sheetsPerTonne(DENSITY.ss304, 'SS 304')],
  'ss-316-sheet': [sheet316, sheetsPerTonne(DENSITY.ss316, 'SS 316')],
  'ss-perforated-sheet': [perforated],
  'ss-circle': [circlesPer100],
  'ss-chequered-plate': [chequered],
  'ss-plate': [plateWeights],
  'ss-coil': [coilMetres],
  'ss-decorative-sheet': [claddingCount],
  'ss-shim-sheet': [shimArea],
  'brass-turned-parts': [brassBar],
  'brass-bushes': [fits],
  'brass-nuts': [nuts],
  'brass-washers': [washers],
  'brass-cable-glands': [glandThreads],
  'brass-terminals': [conductivity],
  'custom-metal-fabrication': [materialWeights],
  'mass-production': [sampling],
  'sheet-metal-fabrication': [materialWeights],
  'laser-cutting': [materialWeights],
  'press-components': [toolSpread],
  'welding-fabrication': [weldMetal],
  'surface-finishing-polishing': [roughness],
  'cnc-turning': [fits],
  'cnc-milling': [roughness],
  'cnc-machined-components': [sampling],
  'vmc-machining': [metricThreads],
  'cnc-drilling': [metricThreads, fits],
  'cnc-thread-cutting': [metricThreads],
  'precision-shafts-bushes': [fits],
  'custom-cnc-fasteners': [fastenerStrength, metricThreads]
};
export const samplingTable = sampling;

// Usual HSN heading, shown only where the heading is clear from the product itself
const FITTING_HSN = '7307 (pipe fittings of iron or steel)';
const BRASS_FITTING_HSN = '7412 (copper-alloy pipe fittings)';
const HSN = {
  'ss-seamless-tube': '7304 (seamless tube)',
  'ss-round-tube': '7306 (welded tube)', 'ss-square-tube': '7306 (welded tube)', 'ss-rectangular-tube': '7306 (welded tube)', 'ss-welded-tube': '7306 (welded tube)',
  'ms-round-tube': '7306 (welded tube)', 'ms-square-tube': '7306 (welded tube)', 'ms-rectangular-tube': '7306 (welded tube)',
  'ss-304-sheet': '7219 for widths of 600 mm and over, 7220 for narrower', 'ss-316-sheet': '7219 for widths of 600 mm and over, 7220 for narrower',
  'ss-plate': '7219 for widths of 600 mm and over', 'ss-coil': '7219 for widths of 600 mm and over, 7220 for narrower',
  'brass-fittings': BRASS_FITTING_HSN, 'brass-nuts': '7415 (copper-alloy nuts and washers)', 'brass-washers': '7415 (copper-alloy nuts and washers)'
};
const CATEGORY_HSN = { 'ss-nipples': FITTING_HSN, 'ms-nipples': FITTING_HSN, 'ss-couplings': FITTING_HSN, 'ss-flanges': FITTING_HSN, 'brass-nipples': BRASS_FITTING_HSN };
export const hsnFor = (product) => HSN[product.slug] || CATEGORY_HSN[product.categorySlug];
