// Half-section drawings for flange and coupling cards. Not to scale.
// Every shape is drawn above the centre line (r = distance from it) and mirrored below.
// steel / pipe / wall: polygons of [x, r]. weld: filled polygons. thread: [x1, x2, r]. hole: [x1, x2, r1, r2].
// solid: [x1, x2] hides the join on the centre line of a part with no bore.
const box = (x1, x2, r1, r2) => [[x1, r1], [x2, r1], [x2, r2], [x1, r2]];
const pipe = (x1, x2, r1 = 18, r2 = 24) => box(x1, x2, r1, r2);
const bolt = [122, 146, 49, 56];

export const typeDrawings = {
  'ss-slip-on-flange': {
    alt: 'Section of a slip-on flange: the pipe sits inside the ring with a weld at the back and one at the front',
    pipe: [pipe(20, 140)],
    steel: [[[110, 25], [146, 25], [150, 25], [150, 42], [146, 42], [146, 62], [122, 62], [122, 34], [110, 34]]],
    weld: [[[110, 25], [98, 24], [110, 34]], [[140, 18], [140, 24], [149, 25]]],
    hole: [bolt]
  },
  'ss-weld-neck-flange': {
    alt: 'Section of a weld neck flange: a tapered hub joins the pipe with one butt weld',
    pipe: [pipe(20, 76)],
    steel: [[[82, 18], [150, 18], [150, 42], [146, 42], [146, 62], [122, 62], [122, 40], [92, 24], [82, 24]]],
    weld: [[[78, 18], [80, 18], [84, 26], [74, 26]]],
    hole: [bolt]
  },
  'ss-blind-flange': {
    alt: 'Section of a blind flange: a solid disc with bolt holes and no bore',
    steel: [[[122, 0], [150, 0], [150, 42], [146, 42], [146, 62], [122, 62]]],
    solid: [122, 150],
    hole: [bolt]
  },
  'ss-socket-weld-flange': {
    alt: 'Section of a socket weld flange: the pipe stops short of a shoulder and is welded on the outside only',
    pipe: [pipe(20, 131)],
    steel: [[[106, 25], [135, 25], [135, 18], [150, 18], [150, 42], [146, 42], [146, 62], [122, 62], [122, 38], [106, 38]]],
    weld: [[[106, 25], [94, 24], [106, 36]]],
    hole: [bolt]
  },
  'ss-threaded-flange': {
    alt: 'Section of a threaded flange: the pipe screws into the ring and there is no weld',
    pipe: [pipe(20, 140)],
    steel: [[[108, 25], [150, 25], [150, 42], [146, 42], [146, 62], [122, 62], [122, 38], [108, 38]]],
    thread: [[109, 140, 24.5]],
    hole: [bolt]
  },
  'ss-lap-joint-flange': {
    alt: 'Section of a lap joint flange: a loose ring behind a stub end that is welded to the pipe',
    pipe: [pipe(20, 60)],
    stub: [[[66, 18], [150, 18], [150, 42], [143, 42], [143, 27], [140, 24], [66, 24]]],
    steel: [[[104, 28], [136, 28], [141, 33], [141, 62], [118, 62], [118, 39], [104, 39]]],
    weld: [[[62, 18], [64, 18], [68, 26], [58, 26]]],
    hole: [[118, 141, 49, 56]]
  },
  'ss-orifice-flange': {
    alt: 'Section of an orifice flange pair: a thin plate between two flanges, each with a pressure tapping',
    pipe: [pipe(10, 38), pipe(202, 230)],
    steel: [
      [[44, 18], [112, 18], [112, 62], [80, 62], [80, 40], [54, 24], [44, 24]],
      [[196, 18], [128, 18], [128, 62], [160, 62], [160, 40], [186, 24], [196, 24]]
    ],
    stub: [box(117, 123, 10, 62)],
    weld: [[[40, 18], [42, 18], [46, 26], [36, 26]], [[198, 18], [200, 18], [204, 26], [194, 26]]],
    hole: [[94, 100, 18, 62], [140, 146, 18, 62]]
  },
  'ss-long-weld-neck-flange': {
    alt: 'Section of a long weld neck flange: a long thick neck passes into the vessel wall',
    wall: [box(44, 56, 33, 70)],
    steel: [[[30, 18], [184, 18], [184, 42], [180, 42], [180, 62], [156, 62], [156, 32], [30, 32]]],
    weld: [[[56, 32], [68, 32], [56, 44]], [[44, 32], [32, 32], [44, 44]]],
    hole: [[156, 180, 49, 56]]
  },
  'ss-reducing-flange': {
    alt: 'Section of a reducing flange: a large ring with a hub and bore for a smaller pipe',
    pipe: [pipe(20, 76, 7, 12)],
    steel: [[[82, 7], [150, 7], [150, 42], [146, 42], [146, 62], [122, 62], [122, 27], [92, 12], [82, 12]]],
    weld: [[[78, 7], [80, 7], [84, 14], [74, 14]]],
    hole: [bolt]
  },

  'ss-full-coupling': {
    alt: 'Section of a full coupling: a sleeve with a female thread at each end joins two equal pipes',
    pipe: [pipe(14, 112), pipe(128, 226)],
    steel: [box(74, 166, 25, 35)],
    thread: [[75, 112, 24.5], [128, 165, 24.5]]
  },
  'ss-half-coupling': {
    alt: 'Section of a half coupling: one end is welded to a tank wall and a pipe screws into the other',
    wall: [box(58, 70, 18, 70)],
    pipe: [pipe(98, 226)],
    steel: [[[70, 18], [88, 18], [94, 25], [142, 25], [142, 40], [70, 40]]],
    weld: [[[70, 40], [84, 40], [70, 54]]],
    thread: [[98, 141, 24.5]]
  },
  'ss-reducing-coupling': {
    alt: 'Section of a reducing coupling: a large thread on one end and a small thread on the other',
    pipe: [pipe(14, 110, 22, 29), pipe(130, 226, 9, 14)],
    steel: [[[74, 30], [114, 30], [120, 15], [166, 15], [166, 26], [140, 40], [74, 40]]],
    thread: [[75, 110, 29.5], [130, 165, 14.5]]
  },
  'ss-threaded-coupling': {
    alt: 'Section of a forged threaded coupling: a thicker body than a plain coupling, threaded at both ends',
    pipe: [pipe(14, 112, 14, 24), pipe(128, 226, 14, 24)],
    steel: [box(72, 168, 25, 43)],
    thread: [[73, 112, 24.5], [128, 167, 24.5]]
  },
  'ss-socket-weld-coupling': {
    alt: 'Section of a socket weld coupling: two pipes stop short of a centre shoulder and are welded outside',
    pipe: [pipe(14, 107), pipe(133, 226)],
    steel: [[[80, 25], [111, 25], [111, 18], [129, 18], [129, 25], [160, 25], [160, 39], [80, 39]]],
    weld: [[[80, 25], [68, 24], [80, 36]], [[160, 25], [172, 24], [160, 36]]]
  },
  'ss-hex-coupling': {
    alt: 'Section and end view of a hex coupling: threads inside and six flats outside for a spanner',
    pipe: [pipe(8, 62), pipe(78, 134)],
    steel: [box(32, 108, 25, 38)],
    thread: [[33, 62, 24.5], [78, 107, 24.5]],
    hex: [188, 42, 24]
  },
  'ss-extended-coupling': {
    alt: 'Section of an extended coupling: a long sleeve carries the thread through an insulated wall',
    wall: [box(84, 156, 37, 70)],
    pipe: [pipe(8, 62), pipe(178, 232)],
    steel: [box(30, 210, 25, 36)],
    thread: [[31, 62, 24.5], [178, 209, 24.5]]
  },
  'ss-welded-coupling': {
    alt: 'Section of a welded coupling: a plain pipe sleeve butt welded between two pipes',
    pipe: [pipe(14, 72), pipe(168, 226)],
    steel: [box(78, 162, 18, 24)],
    weld: [[[74, 18], [76, 18], [80, 27], [70, 27]], [[164, 18], [166, 18], [170, 27], [160, 27]]]
  },
  'ss-forged-coupling': {
    alt: 'Section of a Class 6000 forged coupling: a very thick body matched to thick-walled pipe',
    pipe: [pipe(14, 112, 9, 24), pipe(128, 226, 9, 24)],
    steel: [box(70, 170, 25, 54)],
    thread: [[71, 112, 24.5], [128, 169, 24.5]]
  }
};
