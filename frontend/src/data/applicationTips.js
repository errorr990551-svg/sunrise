// Practical checks for common uses of stainless steel nipples, couplings and flanges.
const threaded = (product) => product.categorySlug !== 'ss-flanges' && !/weld/.test(product.slug);

const rules = [
  [/marine|offshore|coastal|desalination|ship/i, () => 'Salt pits SS 304. Choose SS 316 or 316L.'],
  [/pharma|biotech|clean/i, () => 'SS 316L with a smooth finish is the usual choice. Ask for a material test certificate.'],
  [/food|dairy|beverage|kitchen|hospitality/i, () => 'SS 304 suits most food lines. Use SS 316 for brine, sauces or strong cleaning chemicals.'],
  [/steam|boiler|heat|thermal|condensate|high-temperature/i, () => 'Use a thicker wall (Schedule 80 for pipe fittings) and a seal rated for the steam temperature.'],
  [/dosing|chemical|solvent|fertiliser|reactor/i, () => 'Tell us the chemical, strength and temperature. SS 316 is a common starting point, but not right for every fluid.'],
  [/instrument|gauge|sensor|sampl|transmitter/i, (p) => (threaded(p) ? 'Check whether the instrument port is BSP or NPT before you order.' : 'Give the instrument connection size and pressure class.')],
  [/oil|gas|petro|lpg|fuel/i, (p) => (threaded(p) ? 'NPT is common on this equipment. Follow the thread and wall thickness in the site specification.' : 'Follow the pressure class and material in the site specification.')],
  [/pump|valve|compressor|manifold/i, (p) => (threaded(p) ? 'Match the port thread and leave room to turn a spanner. Vibration calls for a thicker wall.' : 'Match the port size and class on the equipment. Vibration calls for a thicker wall.')],
  [/air|pneumatic|hydraulic/i, (p) => (threaded(p) ? 'Seal the thread with PTFE tape or paste and check the joint for leaks under pressure.' : 'Check the working pressure against the rating before you order.')],
  [/fire/i, () => 'Follow the approved project specification for material, wall and thread.'],
  [/water|plumb|effluent|sanitary/i, () => 'SS 304 suits clean water. Use SS 316 for high-chloride borewell water, seawater or effluent.'],
  [/skid|oem|equipment|assembl|machine/i, () => 'Fix the size, length and thread on one sample, then repeat the same specification for each batch.']
];

export function applicationTips(product) {
  if (!/^ss-(nipples|couplings|flanges)$/.test(product.categorySlug)) return [];
  return product.applications
    .map((name) => ({ name, tip: rules.find(([pattern]) => pattern.test(name))?.[1](product) }))
    .filter((item) => item.tip);
}
