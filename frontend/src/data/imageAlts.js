// What each photo actually shows. Used wherever a page does not give its own alt text.
const alts = {
  'ss-hose-nipple': 'Stainless steel hose nipple with barbed hose end, hex body and male pipe thread',
  'custom-cnc-nipples': 'Six custom CNC-machined stainless steel nipples in different shapes',
  'marine-port-piping': 'Stainless steel pipework beside a port',
  'oil-gas-energy-plant': 'Pipework at an oil and gas plant',
  'pharma-clean-utilities': 'Stainless steel pipework in a pharmaceutical plant',
  'ss-close-nipple': 'Short stainless steel pipe nipple with male thread at both ends',
  'ss-hex-nipple': 'Stainless steel hex nipple with male thread at both ends',
  'ss-reducing-nipple': 'Stainless steel reducing hex nipple with a smaller thread at one end',
  'ss-pipe-fittings-range': 'Stainless steel tees, elbows, couplings and nipples',
  'chemical-process-line': 'Stainless steel pipework in a chemical plant',
  'cnc-turning-ss-nipple': 'CNC lathe cutting a thread on a stainless steel part',
  'food-beverage-cip-skid': 'Stainless steel pipework in a food and beverage plant',
  'hero-ss-nipples-workshop': 'Stainless steel nipples on a workshop bench',
  'ss-nipples-304-316-bsp-npt': 'Four stainless steel nipples marked with grade and thread',
  'ss-barrel-nipple': 'Stainless steel barrel nipple threaded at both ends with a plain centre',
  'ss-316-nipple-range': 'Range of SS 316 nipples',
  'water-treatment-clarifier': 'Clarifier tank at a water treatment plant',
  'cnc-machinist-workshop': 'Machinist at a CNC machine'
};
export const imageAlt = (src) => alts[src.split('/').pop().replace('.webp', '')] || '';
