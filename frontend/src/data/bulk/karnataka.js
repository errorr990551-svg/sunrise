import { entry } from './entry.js';

export const bulk = {
  bengaluru: entry(
    [['Facility contractors in Whitefield and Electronic City', 'Hundreds of equal SS 304 nipples for chiller and cooling-tower loops.'],
      ['Job shops and tool rooms at Peenya', 'Short lots of many sizes, combined into one weekly or monthly order.'],
      ['Pharma units at Bommasandra and Jigani', 'SS 316L nipples with a certificate for each batch.']],
    ['900 pcs: 3/4" SS 304 hex nipple, BSPT, for fan-coil branches', '250 pcs: 2" SS 304 barrel nipple, for chilled-water headers', '300 pcs: 1/4" brass hex nipple, for pneumatics', '80 pcs: 1/2" SS 316L close nipple, NPT, 3.1 certificate'],
    'Small shops can pool orders with neighbours. Ten buyers taking 100 pieces of one size get a better production run than ten separate jobs.',
    'Letting each floor order its own spares. You end up with six brands, three thread standards and no way to compare price.'
  ),
  mysuru: entry(
    [['Food and FMCG plants at Nanjangud', 'SS 304 hex, hose and barrel nipples for steam and wash-down.'],
      ['Heavy-equipment vendors around BEML', 'MS hex nipples and turned parts to approved drawings.'],
      ['Hotels, hospitals and campuses', 'Plant-room sizes bought as one yearly maintenance list.']],
    ['350 pcs: 3/4" SS 304 barrel nipple, Sch 80, for steam', '200 pcs: 1" SS 304 hose nipple, for wash-down', '600 pcs: 3/8" MS hex nipple, BSPP, for hydraulic assemblies', '400 pcs: 1/2" SS 304 hex nipple, for hotel plant rooms'],
    'Hotels should finish pipe repairs by August. Dasara falls in September or October, and occupancy leaves no room for shutdowns.',
    'Copying a food-plant list for a chemical dosing skid. The size may match, but the dosing line needs SS 316.'
  ),
  'hubballi-dharwad': entry(
    [['Railway and bus-body vendors', 'Parts to approved drawings, delivered with inspection records.'],
      ['Foundries on Gokul Road and at Tarihal', 'Cooling and hydraulic nipples as regular wear parts.'],
      ['Dealers serving Gadag, Haveri and Koppal', 'Mixed cartons of SS, MS and brass.']],
    ['800 pcs: 1/2" MS barrel nipple, 75 mm, heavy class', '500 pcs: 3/8" brass hex nipple, for bus air lines', '300 pcs: 1" SS 304 hex nipple, for furnace cooling', '2,500 pcs: mixed 1/2" and 3/4" SS 304 hex nipples, boxed'],
    'Railway tenders give a delivery period, so ask for prices with that date and quantity already written in. Dealers do best with one full pallet per order.',
    'Changing material on an approved drawing without written consent. Stainless in place of MS may sound better and still be rejected.'
  ),
  belagavi: entry(
    [['Hydraulic and pneumatic makers at Udyambag', 'Steel and brass nipples in thousands, made to a fixed drawing.'],
      ['Foundries and machine shops at Macche', 'Coolant, air and pump-test fittings.'],
      ['Sugar mills in the district', 'Sch 80 steam nipples for the pre-season overhaul.']],
    ['4,000 pcs: 1/4" MS hex nipple, BSPP, zinc plated', '2,000 pcs: 1/8" brass hex nipple, BSPT', '500 pcs: 1" SS 304 barrel nipple, Sch 80, for sugar steam', '100 pcs: port adaptor to drawing, NPT x BSPP'],
    'Component makers should lock a yearly price per drawing. Sugar mills should order separately by August so the two jobs do not fight for the same weeks.',
    'Quoting only thread size for hydraulic work. Give working pressure, test pressure and sealing type, because a taper nipple is not a hydraulic fitting by default.'
  ),
  mangaluru: entry(
    [['Refinery, fertiliser and port contractors', 'SS 316 and 316L in Sch 80, listed by area and tag number.'],
      ['Seafood, ice and cold-storage units at Baikampady', 'Hose and hex nipples that face salt water every day.'],
      ['Cashew processors', 'SS 304 Sch 80 nipples for steam cooking and dryers.']],
    ['400 pcs: 1/2" SS 316 hex nipple, NPT, Sch 80, for tappings', '300 pcs: 1" SS 316L barrel nipple, for outdoor lines', '250 pcs: 3/4" SS 316 hose nipple, for wash-down', '150 pcs: 1" SS 304 barrel nipple, Sch 80, for cashew steam'],
    'Finish outdoor joints by the end of May. The southwest monsoon is very heavy here, and wet threads are hard to seal well.',
    'Asking for galvanised as the cheap option outdoors. The zinc is cut away at the threads, which is exactly where rust begins.'
  ),
  tumakuru: entry(
    [['New plants at Vasanthanarasapura', 'One complete size list for water, air and cooling headers.'],
      ['Food-park and copra units', 'SS 304 for steam, hot water and wash points.'],
      ['Aerospace and defence vendors near Gubbi', 'Small lots of turned parts with records.']],
    ['1,000 pcs: 1/2" SS 304 hex nipple, BSPT, for utility drops', '300 pcs: 1-1/2" SS 304 barrel nipple, 150 mm, for headers', '200 pcs: 1/2" NPT x BSPT SS 304 nipple, for imported machines', '150 pcs: 1" SS 304 barrel nipple, Sch 80, for boiler lines'],
    'Order in two stages. Send header sizes when the piping layout is approved, and machine connections after the equipment drawings arrive.',
    'Guessing ports on machines still at sea. Ask the maker for a utility drawing, as many imported units use NPT or metric threads.'
  ),
  ballari: entry(
    [['Shutdown contractors at Toranagallu', 'Cooling-water, steam and hydraulic nipples packed by work area.'],
      ['Sponge-iron and ferro-alloy units', 'Heavy-wall MS and SS 304 sizes for furnace cooling.'],
      ['Mine workshops at Sandur and Hosapete', 'Lubrication and air nipples in repair kits.']],
    ['600 pcs: 1" SS 304 barrel nipple, Sch 80, for cooling water', '250 pcs: 1/2" SS 316 hex nipple, NPT, for tappings', '400 pcs: 1" MS hex nipple, heavy, for mill hydraulics', '500 pcs: 1/2" MS close nipple, for lubrication lines'],
    'Aim to have shutdown material on site two weeks before the gate closes. That leaves time to swap a wrong size.',
    'Packing the whole order in one crate for a five-area shutdown. Teams lose hours sorting. Ask for a bag and label per area.'
  ),
  davanagere: entry(
    [['Rice and maize mills', 'Sch 80 barrel nipples for parboiling steam, plus hex nipples for hot water.'],
      ['Oil and sugar processors around Harihar', 'SS 304 for wet, hot lines that run for weeks without a stop.'],
      ['Dealers for Chitradurga and Shivamogga', 'Assorted cartons in the sizes that local plumbers ask for.']],
    ['400 pcs: 1" SS 304 barrel nipple, Sch 80, for parboiling', '500 pcs: 3/4" SS 304 hex nipple, for soaking tanks', '300 pcs: 1/2" MS barrel nipple, for spinning-mill air', '3,000 pcs: SS 304 hex nipples, 1/2", 3/4" and 1", for dealers'],
    'Mills should stock up before the main paddy arrivals from October onward. After that, a boiler stop means trucks waiting at the gate.',
    'Replacing old imperial spares from memory. Post one worn piece, because machines built decades ago may use Whitworth threads.'
  ),
  kalaburagi: entry(
    [['Cement plants at Sedam, Wadi and Chittapur', 'Large counts of air-line and cooling-water nipples for kiln stops.'],
      ['Dal mills in the city', 'Small, regular lots for boilers, dryers and polishers.'],
      ['Power and solar contractors towards Raichur', 'Project lists with delivery to remote sites.']],
    ['1,000 pcs: 1/2" MS barrel nipple, heavy, for bag-filter air', '500 pcs: 1" SS 304 hex nipple, for mill cooling water', '300 pcs: 3/4" MS hex nipple, heavy, for crusher hydraulics', '200 pcs: 3/4" SS 304 close nipple, for dal-mill boilers'],
    'New tur usually reaches the market from December. Dal mills should finish repairs in October or November, and cement plants should order against the kiln-stop date.',
    'Leaving threads uncapped in a cement yard. Fine dust sets hard with moisture, and the nipple is scrap before it is fitted.'
  ),
  kolar: entry(
    [['Electronics and two-wheeler plants at Narasapura', 'Thousands of equal joints for cooling, chilled water and air.'],
      ['Mango-pulp units at Srinivaspur', 'SS 304 Sch 80 for hot-fill steam, plus hose nipples.'],
      ['Dairy and cold-chain operators', 'Wash-down and hot-water sizes on a yearly list.']],
    ['2,000 pcs: 1/2" SS 304 hex nipple, BSPT, for cooling drops', '800 pcs: 3/8" brass close nipple, for pneumatics', '250 pcs: 1" SS 304 barrel nipple, Sch 80, for pulp steam', '200 pcs: 3/4" SS 304 hose nipple, for wash points'],
    'Mango processing starts around May. Pulp units should fit new steam nipples by March and keep spare sets through the season.',
    'Accepting any "equal" part on an audited line. Ask for the same drawing, grade and packing label each time, then inspect by sample.'
  )
};
