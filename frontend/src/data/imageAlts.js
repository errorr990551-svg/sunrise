// What each picture actually shows. Used wherever a page does not give its own alt text.
const alts = {
  'ss-hose-nipple': 'Stainless steel hose nipple with barbed hose end, hex body and male pipe thread',
  'custom-cnc-nipples': 'Six custom CNC-machined stainless steel nipples in different shapes',
  'marine-port-piping': 'Stainless steel pipework beside a port',
  'oil-gas-energy-plant': 'Pipework at an oil and gas plant',
  'pharma-clean-utilities': 'Stainless steel pipework in a pharmaceutical plant',
  'ss-hex-nipple': 'Stainless steel hex nipple with male thread at both ends',
  'ss-pipe-fittings-range': 'Stainless steel tees, elbows, couplings and nipples',
  'chemical-process-line': 'Stainless steel pipework in a chemical plant',
  'cnc-turning-ss-nipple': 'CNC lathe cutting a thread on a stainless steel part',
  'food-beverage-cip-skid': 'Stainless steel pipework in a food and beverage plant',
  'hero-ss-nipples-workshop': 'Stainless steel nipples on a workshop bench',
  'ss-nipples-304-316-bsp-npt': 'Four stainless steel nipples marked with grade and thread',
  'ss-barrel-nipple': 'Stainless steel barrel nipple threaded at both ends with a plain centre',
  'water-treatment-clarifier': 'Clarifier tank at a water treatment plant',
  'cnc-machinist-workshop': 'Machinist at a CNC machine'
};

// 3D pictures drawn for the site. They are illustrations, not photos, and pages say so.
const illustrations = {
  'nipple-range': 'Barrel, hex and close nipples in stainless steel, black mild steel and brass',
  'counted-carton': 'Open carton of nipples in rows with blue thread caps, and two loose hex nipples in front',
  'schedule-40-80-160': 'Three nipples of the same size with thin, medium and thick walls: Schedule 40, 80 and 160',
  'gauge-check': 'Hex nipple next to a thread ring gauge and a thread plug gauge',

  // One per product, in /assets/images/products/
  'ss-close-nipple': 'Two SS close nipples with thread along almost the full length',
  'ss-reducing-nipple': 'Two SS reducing nipples, each with a cone between a large and a small male thread',
  'ss-hex-reducing-nipple': 'Two SS hex reducing nipples with a hexagon between two different thread sizes',
  'ss-threaded-pipe-nipple': 'SS pipe nipples: two threaded at both ends and one threaded at one end',
  'ss-long-nipple': 'Three SS long nipples of different lengths, threaded at both ends',
  'ss-welded-nipple': 'SS nipple with one threaded end and one bevelled end for welding',
  'ss-304-nipple': 'SS 304 barrel, hex and close nipples side by side',
  'ss-316-nipple': 'SS 316 hex, barrel and close nipples',
  'ss-npt-nipple': 'SS NPT nipples with threads that taper towards each end',
  'ss-bsp-nipple': 'SS BSP hex nipples, one with a sealing washer against the hexagon',
  'ms-barrel-nipple': 'MS barrel nipples, one in black finish and one galvanised',
  'ms-hex-nipple': 'MS hex nipples, one in black finish and one yellow plated',
  'ms-close-nipple': 'MS close nipples, one in black finish and one galvanised',
  'ms-reducing-nipple': 'MS hex reducing nipples, one in black finish and one galvanised',
  'brass-barrel-nipple': 'Two brass barrel nipples with a plain centre and threaded ends',
  'brass-hex-nipple': 'Brass hex nipples with one nickel-plated piece behind',
  'brass-close-nipple': 'Three brass close nipples in two sizes',
  'brass-reducing-nipple': 'Two brass hex reducing nipples with a smaller thread at one end',
  'ss-slip-on-flange': 'SS slip-on flange seen from the hub side and from the face',
  'ss-weld-neck-flange': 'SS weld neck flange with a tapered hub, seen from two sides',
  'ss-blind-flange': 'SS blind flange: a solid disc with bolt holes and no bore',
  'ss-socket-weld-flange': 'SS socket weld flange with a stepped bore that holds the pipe end',
  'ss-threaded-flange': 'SS threaded flange with a female thread in the bore',
  'ss-lap-joint-flange': 'SS lap joint flange with its loose ring and stub end',
  'ss-orifice-flange': 'Pair of SS orifice flanges with the orifice plate between them and pressure tappings in the rims',
  'ss-long-weld-neck-flange': 'SS long weld neck flange with a long straight hub',
  'ss-reducing-flange': 'SS reducing flange with a bore much smaller than the flange size',
  'ss-full-coupling': 'SS full coupling, whole and cut open to show thread from both ends',
  'ss-half-coupling': 'SS half coupling, whole and cut open to show thread at one end',
  'ss-reducing-coupling': 'SS reducing coupling, whole and cut open to show two thread sizes',
  'ss-threaded-coupling': 'SS threaded coupling, whole and cut open to show the female thread',
  'ss-socket-weld-coupling': 'SS socket weld coupling, whole and cut open with a pipe in the socket',
  'ss-hex-coupling': 'Two SS hex couplings with female threads',
  'ss-extended-coupling': 'SS extended coupling, whole and cut open along its length',
  'ss-welded-coupling': 'SS weld coupling joining two pipes, with a loose coupling in front',
  'ss-forged-coupling': 'SS forged coupling with a thick wall, whole and cut open',
  'ss-round-tube': 'Stack of SS round tubes',
  'ss-square-tube': 'Stack of SS square tubes',
  'ss-rectangular-tube': 'Stack of SS rectangular tubes',
  'ss-seamless-tube': 'SS seamless tubes with thick walls and no weld line',
  'ss-welded-tube': 'SS welded tubes, with the long weld seam showing on one tube',
  'ss-capillary-tube': 'Coil of SS capillary tube with three short cut lengths',
  'ss-mirror-polished-tube': 'Mirror-polished SS tubes',
  'ms-round-tube': 'Stack of MS round tubes in black finish',
  'ms-square-tube': 'Stack of MS square tubes in black finish',
  'ms-rectangular-tube': 'Stack of MS rectangular tubes in black finish',
  'ss-304-sheet': 'Stack of SS 304 sheets',
  'ss-316-sheet': 'SS 316 sheets with blue protective film peeled back at one corner',
  'ss-perforated-sheet': 'SS perforated sheets, one with round holes and one with square holes',
  'ss-circle': 'SS circles in three diameters',
  'ss-chequered-plate': 'SS chequered plate with raised lozenge pattern',
  'ss-plate': 'SS plates with square and round cut pieces',
  'ss-coil': 'Two SS coils of different widths',
  'ss-decorative-sheet': 'SS decorative sheets in gold, hairline, embossed and copper finishes',
  'ss-shim-sheet': 'Roll of thin SS shim with cut shim pieces',
  'brass-turned-parts': 'Turned brass parts, including a knurled part, a pin and a threaded bush',
  'brass-fittings': 'Brass elbow, tee, union, cap and plug, with one nickel-plated nipple',
  'brass-bushes': 'Brass bushes: plain, flanged and grooved',
  'brass-nuts': 'Brass nuts: hex, thin, flanged, domed and knurled',
  'brass-washers': 'Brass washers in several sizes, flat and stacked',
  'brass-inserts': 'Knurled brass threaded inserts',
  'brass-cable-glands': 'Brass and nickel-plated cable glands on black cable, with a locknut',
  'brass-terminals': 'Brass terminal bar, lugs, terminal bolt and contact pins',
  'custom-metal-fabrication': 'Fabricated steel machine frame with a top plate and four feet',
  'sheet-metal-fabrication': 'Sheet metal box with vents and a bent bracket',
  'laser-cutting': 'Laser-cut steel sheet with holes, slots and two cut-out parts',
  'welding-fabrication': 'Flanged branch welded onto a stainless steel pipe',
  'surface-finishing-polishing': 'The same steel part in four finishes, from matt to mirror',
  'prototype-development': 'A part in three stages: bar, first turning and finished prototype',
  'mass-production': 'Rows of identical stainless steel hex nipples',
  'press-components': 'Pressed parts: a deep-drawn cup, stamped plates, a brass cap and a bracket',
  'cnc-turning': 'Turned parts: a stepped shaft, a flanged bush and a knurled brass nozzle',
  'cnc-milling': 'Milled steel housing with pockets and two milled blocks',
  'cnc-machined-components': 'Machined parts: shaft, housing block, nipple, flanged bush and brass knob',
  'custom-cnc-fasteners': 'Custom fasteners: bolt, stud, shoulder screw, nut and brass spacer',
  'vmc-machining': 'VMC-machined steel plate with bosses, a pocket and bolt holes',
  'cnc-drilling': 'Drilled steel plate with hole patterns and a cross-drilled shaft',
  'precision-shafts-bushes': 'Ground steel shaft in front of two bronze-coloured bushes',
  'cnc-thread-cutting': 'Threaded bolt, a nut cut open to show its thread and a brass threaded part',
  'multi-axis-cnc-machining': 'Machined impeller with curved blades and a multi-face valve block'
};

const nameOf = (src) => src.split('/').pop().replace('.webp', '');
export const isIllustration = (src) => nameOf(src) in illustrations;
export const imageAlt = (src) => illustrations[nameOf(src)] || alts[nameOf(src)] || '';

// Three nipples have a photo-style picture of their own. Every other product has a 3D one.
const ownPicture = ['ss-hex-nipple', 'ss-barrel-nipple', 'ss-hose-nipple'];
export const productImage = (slug) => `/assets/images/${ownPicture.includes(slug) ? '' : 'products/'}${slug}.webp`;

// Extra pictures in the product gallery, chosen because they show something a buyer of that product needs
const extras = {
  'ss-nipples': ['schedule-40-80-160', 'gauge-check', 'ss-nipples-304-316-bsp-npt'],
  'ms-nipples': ['nipple-range', 'gauge-check', 'counted-carton'],
  'brass-nipples': ['nipple-range', 'gauge-check', 'counted-carton'],
  'ss-couplings': ['ss-pipe-fittings-range', 'gauge-check'],
  'brass-parts': ['cnc-turning-ss-nipple'],
  'cnc-machining-services': ['cnc-machinist-workshop', 'custom-cnc-nipples']
};
export const productGallery = ({ slug, categorySlug }) => [
  productImage(slug),
  ...(extras[categorySlug] || []).map((name) => `/assets/images/${name}.webp`)
];
