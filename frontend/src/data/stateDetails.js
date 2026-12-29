// What each state page adds to its city pages: a starting point per city, a buying calendar, order planning and FAQs.
// cities: [who buys, start with, check first]. calendar: [when, what happens, what to do].
const row = (buyers, start, check) => [buyers, start, check];

export const stateDetails = {
  'tamil-nadu': {
    cities: {
      chennai: row('Car and electronics plants, skid builders, port and refinery contractors', 'SS 304 indoors, SS 316 for roofs, yards and anything near the sea', 'Is each line indoors or outdoors?'),
      coimbatore: row('Pump, valve and wet-grinder makers', 'SS 304 hex nipples in the port sizes of each pump', 'Thread and length of every port, not just the pump model'),
      hosur: row('Vehicle plants and their parts suppliers', 'SS 304 and plated MS on a yearly rate', 'Current drawing revision'),
      tiruppur: row('Dyeing units, boiler contractors, effluent plants', 'SS 316 or 316L for hot salt liquor, Sch 80 for steam', 'Bleach strength and temperature'),
      salem: row('Hardware dealers, kitchen makers, sago mills', 'SS 304 from 1/2" to 1", in counted boxes', 'Nickel figure on the certificate'),
      madurai: row('Hotels, hospitals and building contractors', 'SS 304 for hot-water lines behind walls', 'Joint count taken on site, not from the drawing'),
      tiruchirappalli: row('Boiler vendors, heavy fabricators, rail and defence suppliers', 'Sch 80 or heavier, grade as drawn', 'Certificate type and inspection date'),
      erode: row('Turmeric processors, dyeing units, spinning mills', 'SS 304 for wash and steam lines, SS 316 for dye lines', 'Separate bins for the two'),
      thoothukudi: row('Port, salt works, desalination and power plants', 'SS 316L, or duplex where warm seawater stands', 'Fluid temperature and whether it stands still'),
      namakkal: row('Rig builders, tanker and truck-body shops, poultry farms', 'Heavy-wall MS for rigs, SS 304 for tankers', 'Same thread through the whole machine kit')
    },
    calendar: [
      ['January to April', 'Farm pump sales peak, and new turmeric reaches Erode', 'Pump makers fix sizes in October. Turmeric units change steam fittings in December.'],
      ['April and May', 'Festival season fills the hotels in Madurai', 'Close guest-block pipework in March.'],
      ['August', 'Last dry window before the main rains', 'Order roof and yard material for Chennai and the coast.'],
      ['October to December', 'Northeast monsoon', 'Cap open threads on site. Use the pause to overhaul rigs and build spare kits.']
    ],
    planTitle: 'One order for several Tamil Nadu sites',
    plan: [
      'Goods from Ahmedabad normally enter the state at Hosur. Salem, Erode, Tiruppur and Coimbatore follow along the same highway, so units in those towns can share one load. Write a separate size list for each address.',
      'Madurai and Thoothukudi are the far end of the route. Buy fewer, larger lots there, and keep a season of spares on the shelf.'
    ],
    faqs: [
      { q: 'Do I need SS 316 everywhere in Tamil Nadu?', a: 'No. It earns its price outdoors on the coast, in dye houses and in desalination plants. In dry inland towns such as Hosur, Salem and Namakkal, SS 304 is enough for most lines.' },
      { q: 'Which thread do Tamil Nadu pumps use?', a: 'Pumps made around Coimbatore mostly carry BSP threads. Imported skids and instruments in Chennai plants are often NPT. Check the port before you order, because the two look alike.' },
      { q: 'Can nipples for Hosur and Salem come in one delivery?', a: 'Yes. Both lie on the same road from Bengaluru. Send one enquiry with a size list per site and ask for the goods to be packed by address.' },
      { q: 'What should a dye house in Tiruppur or Erode order?', a: 'SS 316 or 316L for hot liquor with salt, and Schedule 80 for steam headers. Hypochlorite bleach can attack even 316, so send its strength and temperature first.' }
    ]
  },
  maharashtra: {
    cities: {
      mumbai: row('Tower and hospital contractors, refinery and shipyard vendors, metal traders', 'SS 304 inside buildings, SS 316 on terraces and near the docks', 'Can the joint be reached once the wall is closed?'),
      pune: row('Pump, compressor and machine builders, vehicle plants', 'SS 304 or brass to a fixed drawing', 'One part description in design and in purchase'),
      nashik: row('Wineries, dairies, engineering units, hotels', 'SS 304 for glycol, wash water and hose points', 'Does the line carry product? If so, use hygienic unions'),
      'chhatrapati-sambhajinagar': row('Vehicle and beverage plants, pharma units, Jalna steel mills', 'SS 316 where cooling water is reused many times', 'Chloride level of the recycled water'),
      nagpur: row('Power stations, mines, regional distributors', 'Sch 80 for steam and tappings, SS 304 for stock', 'Sealant rated for steam'),
      kolhapur: row('Foundries, sugar mills, dairies', 'Sch 80 barrel nipples for steam, SS 304 for cooling water', 'Storage above flood level'),
      thane: row('Chemical and dye makers, tower contractors', 'SS 316L for reactors, SS 304 for buildings', 'Name, strength and temperature of the chemical'),
      'navi-mumbai': row('Data centres, Taloja process plants, exporters', 'Equal SS 304 nipples for chilled water, SS 316L for process', 'Vents, drains and gauge points in the count'),
      solapur: row('Towel mills, sugar factories, boiler firms', 'Sch 80 for steam, a separate list for thermic fluid', 'Sealant rated above the oil temperature'),
      palghar: row('Bulk-drug, dye and effluent plants at Tarapur and Boisar', 'SS 316L outdoors and on solvent lines', '304 and 316L kept in separate, marked bins')
    },
    calendar: [
      ['January to March', 'Grape crushing in Nashik, and dry months ahead in Marathwada', 'Wineries finish pipework in December. Plants around Sambhajinagar stop leaks before March.'],
      ['May', 'Last month before heavy rain in the west', 'Bring riser, terrace and yard material to site in Mumbai, Thane and Palghar.'],
      ['June to September', 'Monsoon, with power-station outages in Vidarbha', 'Store cartons high and dry. Release overhaul lists as soon as dates are fixed.'],
      ['October onwards', 'Sugar crushing begins', 'Mills in Kolhapur and Solapur close their steam list by August.']
    ],
    planTitle: 'Planning an order for Maharashtra',
    plan: [
      'The state shares a border with Gujarat, and Palghar, Thane and Mumbai sit on the direct highway from Ahmedabad. Smaller, more frequent lots can work there. Compare the freight on four small loads with the cost of holding a year of stock.',
      'Nagpur and Solapur are much further. Contractors there do better with one planned load per shutdown, and a short second order for late changes.'
    ],
    faqs: [
      { q: 'Is SS 304 good enough for Mumbai buildings?', a: 'Inside, usually yes. Terraces, cooling towers and basements that stay wet are different, because sea air reaches them. Use SS 316 there, or anywhere you cannot open the wall later.' },
      { q: 'What do MIDC chemical units need to send with an enquiry?', a: 'The fluid, its strength, the temperature and the pressure for each line. "Acid line" is not enough. Weak and strong forms of the same acid can need different metals.' },
      { q: 'When should sugar mills order steam nipples?', a: 'By August. Crushing usually starts in October or November, and every mill in Kolhapur and Solapur wants the same Schedule 80 sizes in the weeks before it.' },
      { q: 'Can traders in Masjid Bunder and Lohar Chawl buy stock sizes?', a: 'Yes. Start with SS 304 from 1/4" to 2" in hex and barrel, counted and boxed. Watch sales for a month, then reorder by size.' }
    ]
  },
  karnataka: {
    cities: {
      bengaluru: row('Workshops, aerospace vendors, campuses and plant rooms', 'SS 304 for cooling loops, SS 316L for pharma utilities', 'One thread standard for the whole site'),
      mysuru: row('Food plants, heavy-equipment vendors, hotels', 'SS 304 for steam and wash points', 'A separate SS 316 line for chemical dosing'),
      'hubballi-dharwad': row('Rail and bus-body vendors, foundries, dealers', 'MS to approved drawings, SS 304 for cooling water', 'Written consent before any material change'),
      belagavi: row('Hydraulics makers, foundries, sugar mills', 'Steel and brass to drawing, Sch 80 for mills', 'Working pressure and type of seal'),
      mangaluru: row('Refinery, port, fertiliser and seafood plants', 'SS 316 or 316L for everything outdoors', 'Joints closed before June'),
      tumakuru: row('New factories, food park, copra units', 'SS 304 for water, air and steam headers', 'Port threads on machines that are still in transit'),
      ballari: row('Steel plants, sponge-iron units, ore mines', 'Sch 80 in SS 304 or MS', 'Bags labelled by shutdown area'),
      davanagere: row('Rice and maize mills, oil processors, dealers', 'Sch 80 barrel nipples for parboiling steam', 'Old machines with Whitworth threads'),
      kalaburagi: row('Cement plants, dal mills, solar and power projects', 'Heavy-wall SS 304 for cooling, MS for dry air', 'Thread caps left on until fitting'),
      kolar: row('Electronics and two-wheeler plants, mango-pulp units', 'Equal SS 304 nipples in volume', 'Same drawing and label on every lot')
    },
    calendar: [
      ['March to May', 'Mango pulp season begins in Kolar', 'Fit new steam nipples by March and hold a spare set.'],
      ['May', 'Heavy rain is close on the coast', 'Close outdoor joints in Mangaluru before the month ends.'],
      ['August and September', 'Dasara approaches in Mysuru, and sugar mills prepare', 'Hotels and mills finish pipe repairs in August.'],
      ['October to December', 'Paddy, maize and new tur reach the mills', 'Davanagere and Kalaburagi mills stock boiler fittings before the first trucks arrive.']
    ],
    planTitle: 'Which Karnataka towns can share a load',
    plan: [
      'Road freight from Ahmedabad comes down through Pune. Belagavi, Hubballi, Davanagere, Tumakuru and Bengaluru lie along that highway in this order, so dealers and plants on it can combine lots.',
      'Mysuru and Kolar are reached through Bengaluru. Ballari, Kalaburagi and Mangaluru lie off the main line, so plan their loads separately and ask for the transit time with the quote.'
    ],
    faqs: [
      { q: 'BSP or NPT for Karnataka plants?', a: 'Water, steam and air lines are mostly BSP. Aerospace, hydraulic and imported electronics lines are often NPT or metric. Bengaluru campuses can have both, so settle one standard per building.' },
      { q: 'Which grade should I use in Mangaluru?', a: 'SS 316 or 316L outdoors. Salt air marks SS 304 quickly there. Galvanised steel is no answer either, because threading cuts through the zinc.' },
      { q: 'What suits steel and cement sites in Ballari and Kalaburagi?', a: 'Thick walls. Dust, heat and vibration wear out a thread long before rust does. Schedule 80 in SS 304 for water, and heavy MS for dry air and hydraulics below its rated pressure.' },
      { q: 'Can small workshops in Peenya order short lots?', a: 'Yes, stock sizes are sold in small lots. For special parts, pool the same size with a neighbour. One run of 1,000 costs less per piece than ten runs of 100.' }
    ]
  },
  telangana: {
    cities: {
      hyderabad: row('Data centres, laboratories, hospitals, dealers', 'SS 304 for chilled water, SS 316L for clean utilities', 'No threads on high-purity water'),
      'medchal-jeedimetla': row('Small drug units, workshops, plastics makers', 'SS 316L for reactors, SS 304 for boilers', 'A sample or caliper readings for old parts'),
      'sangareddy-patancheru': row('Drug makers, solvent recovery, heavy engineering', 'SS 316L in sets for each reactor', 'Fluid list approved by the process team'),
      'shamshabad-shadnagar': row('Aerospace shops, warehouses, airport services', 'SS 304 for utilities, turned parts to drawing', 'Fire-line papers kept apart from water lines'),
      warangal: row('Rice and oil mills, textile park, rail vendors', 'Sch 80 for parboiling steam, SS 316 for dye liquor', 'Refrigerant in cold stores before using brass'),
      karimnagar: row('Granite cutters, rice mills, powerlooms', 'Heavy-wall SS 304 or MS on slurry lines', 'Pieces worn out per saw each year'),
      nizamabad: row('Turmeric units, rice mills, jaggery makers', 'SS 304 for hot water and washing', 'A fixed date for changing nipples'),
      'khammam-kothagudem': row('Coal mines, power stations, paperboard mill', 'Heavy MS for mines, SS 316 for tappings', 'Separate stores codes for each'),
      'nalgonda-suryapet': row('Cement plants, rice mills, RO builders', 'SS 304 on treated water, SS 316 on the reject side', 'Which side of the membrane the nipple is on'),
      'ramagundam-peddapalli': row('Power station, fertiliser plant, mines', 'Sch 80 steel and stainless', 'No brass anywhere near ammonia')
    },
    calendar: [
      ['January and February', 'Chiller season is near, and rabi paddy follows', 'Order chilled-water spares in Hyderabad. Mills change boiler fittings between crops.'],
      ['January to April', 'Fresh turmeric reaches Nizamabad', 'Keep steam and wash-line spares in store by December.'],
      ['July to September', 'Godavari floods can cut roads near Bhadrachalam', 'Send heavy loads for Khammam and Kothagudem before July.'],
      ['October', 'Kharif paddy arrives', 'Mills in Miryalaguda, Warangal and Karimnagar buy in September.']
    ],
    planTitle: 'Planning an order for Telangana',
    plan: [
      'Most loads arrive through Solapur, so Sangareddy and Patancheru come before Hyderabad itself. The other districts are fed from Hyderabad. A drug maker with plants on both sides of the city can take one load with two drops.',
      'Power, mining and fertiliser sites in the north and east buy against outage dates. Fix the list two weeks before dispatch, and put late items on a small second order.'
    ],
    faqs: [
      { q: 'Is SS 304 enough for Hyderabad?', a: 'For chilled water, plant water and steam, yes. There is no salt air. Move to SS 316L where solvents, acids or strong cleaning chemicals are used.' },
      { q: 'Can I use brass in Telangana cold stores?', a: 'Only after checking the refrigerant. Many chilli and food stores run on ammonia, which can crack brass. Use stainless or approved steel there.' },
      { q: 'What do drug makers in Patancheru usually order?', a: 'SS 316L hex, close and barrel nipples for utilities and transfer lines, in sets for each reactor. Hydrochloric acid and hot chlorides need a different metal, so let the process team approve the list.' },
      { q: 'Which wall should a rice mill choose?', a: 'Schedule 80 for parboiling steam and Schedule 40 for soaking tanks and cold water. Threading removes part of the wall, and steam finds the thin spot first.' }
    ]
  },
  'west-bengal': {
    cities: {
      kolkata: row('Hospitals, campuses, tanneries, Burrabazar traders', 'SS 304 for buildings, SS 316 for tannery water', 'Thread on old pipework, measured on one opened joint'),
      howrah: row('Foundries, galvanisers, fitting makers', 'MS for dry hydraulics, SS 316 beside acid baths', 'Grade on paper, not by look'),
      haldia: row('Refinery, chemical plants, docks', 'SS 316L outdoors, Sch 80 for steam', 'Site rules on packing, colour marks and PMI'),
      durgapur: row('Steel plants, power stations, shutdown contractors', 'Sch 80 SS 304 for cooling, heavy MS for hydraulics', 'What is left in store from the last shutdown'),
      'asansol-raniganj': row('Coal mines, locomotive vendors, paper mills', 'Heavy MS as a stores item', 'Whitworth threads on very old machines'),
      'kharagpur-midnapore': row('Rail workshops, foundries, potato cold stores', 'SS 304, and no brass on ammonia lines', 'Refrigerant, brine or plain water?'),
      siliguri: row('Tea factories, machinery makers, wholesalers', 'Sch 80 SS 304 for dryer steam', 'Small dry packs for the hills'),
      'hooghly-serampore': row('Jute mills, warehouses, cold stores', 'Sch 80 for steam mains, copies of old parts', 'Whole steam joints changed together'),
      bardhaman: row('Parboiling mills, oil mills, cold stores', 'Sch 80 for steam, Sch 40 for soaking tanks', 'Boiler pressure'),
      'barrackpore-kalyani': row('Ordnance and wagon vendors, jute mills, hospital', 'Turned parts and SS 304 to drawing', 'A real sample if the drawing says "as per sample"')
    },
    calendar: [
      ['January', 'Cold stores are empty before potatoes arrive', 'Change joints and test cooling lines in Hooghly, Bardhaman and Midnapore.'],
      ['May', 'Last dry weeks in the south, with cyclones possible', 'Finish basement and street-level work in Kolkata. Bring in outdoor spares at Haldia.'],
      ['September and October', 'Durga Puja', 'Labour and trucks are short. Have goods on site before the holidays.'],
      ['October to December', 'Aman paddy arrives, and tea gardens stop plucking', 'Rice mills buy in September. Tea factories send the winter overhaul list in October.']
    ],
    planTitle: 'Planning for a long haul from Ahmedabad',
    plan: [
      'West Bengal is on the other side of the country from our works, so an urgent small parcel costs a lot per piece. Group a quarter of needs into one load, and keep one spare set of the sizes that stop your plant.',
      'Durgapur, Asansol and Bardhaman lie along the Grand Trunk Road, and Haldia is reached through Kharagpur. Plants on the same road can share a vehicle. Siliguri has its own route, so plan it on a separate order.'
    ],
    faqs: [
      { q: 'How early should a West Bengal plant order for a shutdown?', a: 'Count back from the shutdown date: inspection, dispatch, road time and a week in hand to swap a wrong size. Ask for the transit time to your pin code with the quote.' },
      { q: 'Which nipples suit tea dryers?', a: 'SS 304 barrel nipples in Schedule 80 for steam coils and headers. The air in North Bengal is damp for months, so plain mild steel rusts from outside as well.' },
      { q: 'Can I use brass in a potato cold store?', a: 'Not on ammonia, which can crack it. Use stainless or specified carbon steel on refrigerant lines. Brass is fine on compressed air well away from them.' },
      { q: 'Do you supply wholesalers in Burrabazar and Siliguri?', a: 'Yes. Give a list of sizes with a count per carton. For goods that travel on to the hills or the Northeast, ask for small, strong, dry packs.' }
    ]
  },
  'madhya-pradesh': {
    cities: {
      indore: row('Snack, dairy and pharma plants, tower contractors', 'SS 304, with Sch 80 for boilers', 'Thermic fluid listed apart from steam'),
      'pithampur-dhar': row('Vehicle plants, forging units, SEZ factories', 'SS 304 on a yearly schedule', 'One supplier for one part number'),
      'bhopal-mandideep': row('Heavy-electrical vendors, drug makers, hospitals', 'SS 316L for pharma, SS 304 for buildings', 'Approved makes and test papers in the tender'),
      jabalpur: row('Ordnance and rail vendors, dal mills, marble cutters', 'Drawing parts, plus SS 304 for water lines', 'Signed drawing revision'),
      'gwalior-malanpur': row('Biscuit and FMCG plants, mustard-oil mills', 'Sch 80 for steam and hot oil', 'Sealant that stands both heat and cold'),
      'dewas-ujjain': row('Soy plants, Nagda chemicals, pilgrim works', 'SS 304 for steam, SS 316L for chemicals', 'Ready-cut lengths for solvent areas'),
      singrauli: row('Power stations, coal mines, scrubber builders', 'Sch 80 for steam, heavy MS for mines', 'Alloy named by the scrubber supplier'),
      'satna-katni': row('Cement plants, lime kilns, rail vendors', 'Rugged MS for air headers, SS for water', 'Header blown clean before fitting'),
      'ratlam-neemuch': row('Namkeen and spice units, rail workshops', 'SS 304 in Sch 80 for fryers and steam', 'A few night spares, even with a near supplier'),
      'sagar-bina': row('Bina refinery contractors, institutions, flour mills', 'SS 316, NPT, Sch 80 for the refinery', 'Project specification number')
    },
    calendar: [
      ['February and March', 'Mustard reaches Morena and Bhind, and defence orders close for the year', 'Mills are ready by February. Vendors book machining time in December.'],
      ['June to September', 'Cement kilns take long stops during the rains', 'Satna and Katni plants send lists in May, sorted by area.'],
      ['August', 'Snack makers prepare for Diwali', 'Finish boiler work in Indore and Ratlam.'],
      ['October to January', 'Soybean arrives, then fog slows northern roads', 'Dewas plants buy in September. Gwalior buyers add transit days.']
    ],
    planTitle: 'Using the short distance from Gujarat',
    plan: [
      'Ratlam, Dhar, Pithampur and Indore are among the nearest markets to Ahmedabad outside Gujarat. A yearly rate with smaller releases can suit you better than one big delivery, because the road leg is short.',
      'Singrauli, Satna and Jabalpur sit on the far side of the state. Treat them like a separate market: one load per overhaul, fixed dates and labels for each unit.'
    ],
    faqs: [
      { q: 'Do nipples for Indore and Pithampur need SS 316?', a: 'Usually not. The climate is dry and inland, so SS 304 covers water, steam and air. Choose SS 316L for pharma utilities and chemical dosing.' },
      { q: 'What seals a thermic-fluid joint in a snack plant?', a: 'A paste rated above the oil temperature, on a clean Schedule 80 thread. Ordinary PTFE tape is made for lower heat, and hot oil finds small gaps that steam does not.' },
      { q: 'Can one tender for Bhopal cover hospital plumbing and plant rooms?', a: 'Yes, if each list names its grade, wall, thread and test papers. Collect the approved-make list before you bid, and price sealant, spares and freight along with the nipples.' },
      { q: 'Are works for Simhastha 2028 worth ordering early?', a: 'Yes. Ujjain projects will ask for the same plumbing sizes in the same months. Fix sizes and rates first, then release lots as each site is ready.' }
    ]
  },
  'andhra-pradesh': {
    cities: {
      visakhapatnam: row('Steel plant, refinery, shipyard, seafood exporters', 'SS 316 or 316L outdoors, SS 304 under cover', 'Clean tools that have not touched carbon steel'),
      'anakapalle-parawada': row('Drug makers, SEZ plants, jaggery units', 'SS 316L for reactors and effluent', 'Vendor approval before the first bulk lot'),
      vijayawada: row('Autonagar workshops, builders, wholesalers', 'SS 304 for buildings, MS and brass for workshops', 'Racks above flood level'),
      guntur: row('Chilli stores, tobacco plants, spinning mills', 'Sch 80 for steam, SS 304 for washing', 'Ammonia in the cold store'),
      'rajahmundry-kakinada': row('Fertiliser and gas plants, prawn units, paper mills', 'SS 316 near salt water, Sch 80 for paper mills', 'Town water or seawater?'),
      'nellore-krishnapatnam': row('Port, power plants, hatcheries', 'SS 316L on the seawater side', 'Brushes made of stainless, not steel wool'),
      'tirupati-sri-city': row('Export factories, temple kitchens, pulp units', 'SS 304, with NPT and metric adaptors', 'M20 and M22 ports that look like BSP'),
      kurnool: row('Cement plants, solar parks, spinning mills', 'MS for dry air, SS 304 for cleaning water', 'Labour cost of changing points across the site'),
      'anantapur-hindupur': row('Car plant suppliers, silk dyers, stone units', 'SS 304 and brass to schedule, SS 316 for dye', 'Leak test before handover'),
      'eluru-bhimavaram': row('Hatcheries, feed mills, seafood plants', 'SS 316 for brackish water, Sch 80 for feed mills', 'No brass in hatchery water')
    },
    calendar: [
      ['January to May', 'Chilli, solar cleaning and mango pulp follow one another', 'Guntur buys in November, Kurnool in December, Chittoor by April.'],
      ['Between culture cycles', 'Ponds and tanks are empty', 'Bhimavaram and Nellore farms change underwater joints now.'],
      ['By September', 'Cyclone season lies ahead', 'Seal a box of outdoor spares at each coastal site.'],
      ['October to December', 'Cyclones and the northeast monsoon', 'Avoid urgent transport. Keep finished joints capped in Nellore.']
    ],
    planTitle: 'Coast and inland need two lists',
    plan: [
      'Split every Andhra order in two before you ask for prices. The coastal list, from Visakhapatnam to Nellore, is mostly SS 316. The inland list for Kurnool, Anantapur and the mills is mostly SS 304, MS and brass. Mixing them makes you pay for 316 where it does nothing, or lose 304 where it fails.',
      'Loads for the north coast and the delta usually come through Hyderabad. Tirupati, Hindupur and Sri City can also be reached through Bengaluru, so ask which route is quoted.'
    ],
    faqs: [
      { q: 'Which nipple is right for shrimp hatcheries?', a: 'SS 316 or 316L. Brackish water pits SS 304, and copper from brass fittings can harm shrimp larvae. Plastic is also common on low-pressure tank lines.' },
      { q: 'Will SS 316 survive seawater on the Andhra coast?', a: 'In spray and wash-down it does well if it is rinsed. In warm seawater that stands in the pipe it can pit, so ask the designer about duplex steel.' },
      { q: 'What thread do factories in Sri City use?', a: 'It depends on where the machine came from. American lines use NPT, Japanese and European lines use BSP or metric. Get the utility drawing before you order adaptors.' },
      { q: 'Do you deliver to building sites around Amaravati?', a: 'Yes, by road from Ahmedabad. Send the pin code and a floor-wise list. Contractors with several sites can use one rate and name a delivery address for each.' }
    ]
  },
  odisha: {
    cities: {
      bhubaneswar: row('Hospitals, hotels, campuses, water-treatment builders', 'SS 304 indoors, SS 316 on open roofs', 'Exposure of each roof and basement line'),
      cuttack: row('Furnace units, workshops, wholesalers', 'SS 304 for cooling, heavy MS for hydraulics', 'Threads cleaned and gauged after a flood'),
      'rourkela-sundargarh': row('Steel-plant contractors, sponge-iron units, mines', 'Sch 80 for steam and cooling', 'Shop and equipment number on every line'),
      'jharsuguda-sambalpur': row('Aluminium smelters, power plants, coal mines', 'SS 304 for cooling, SS 316 for tappings', 'Insulated sections near the potlines'),
      'angul-talcher': row('Coalfields, power stations, fertiliser project', 'Sch 80 stainless, heavy MS for mines', 'Heat-wise certificates for new plants'),
      'paradip-jagatsinghpur': row('Refinery, port, fertiliser plants', 'SS 316 or 316L, Sch 80', 'Acid lines left to the plant designer'),
      'kalinganagar-jajpur': row('Steel and stainless plants, chromite mines', 'SS 304 for cooling, SS 316L for dosing', 'Gate-pass list for each plant'),
      'keonjhar-joda-barbil': row('Iron-ore mines, pellet plants, truck fleets', 'Heavy-wall MS kits, SS 304 for spray water', 'Rated fittings on excavator hydraulics'),
      'balasore-bhadrak': row('Paper and alloy plants, Dhamra port, fisheries', 'SS 316 near the sea, SS 304 for steam', 'A restart kit counted by system'),
      'rayagada-koraput': row('Alumina refineries, paper mill, aerospace vendors', 'SS 304 and 316 on utilities only', 'No stainless on hot, strong caustic')
    },
    calendar: [
      ['November to February', 'The best months for outdoor pipework', 'Do yard and rack jobs around Jharsuguda and Angul now, not in May.'],
      ['April and May', 'First cyclone season, then Rath Yatra', 'Finish hotel and rooftop work in Bhubaneswar. Bring in spares at Paradip.'],
      ['By June', 'Mine roads and hill roads turn difficult', 'Refill repair kits at Joda and Barbil. Send the monsoon stock to Koraput.'],
      ['September', 'Second cyclone season is near', 'Open each emergency box and replace what was used.']
    ],
    planTitle: 'Planning an order for Odisha',
    plan: [
      'Loads for Rourkela, Jharsuguda, Angul and Joda come in from the west through Nagpur and Raipur. Bhubaneswar, Cuttack, Paradip and Balasore are served along the eastern highway. Group your sites by these two routes, not by company division.',
      'Mines, smelters and ports lose far more from one stopped line than from a box of spares. Count spares by system, such as pump house, boiler and conveyor, and store them at the site that needs them.'
    ],
    faqs: [
      { q: 'What wall thickness do Odisha mines and steel plants need?', a: 'Schedule 80 or heavy-class MS is the usual start. Grit, shaking and pressure pulses wear a thin thread quickly. For high-pressure excavator circuits, use rated hydraulic fittings, not pipe nipples.' },
      { q: 'Can stainless nipples be used in an alumina refinery?', a: 'On water, air, steam and instrument lines, yes. Hot, strong caustic can crack stainless under stress. Follow the plant specification there, which often names carbon steel or a nickel alloy.' },
      { q: 'Is SS 316L safe for acid at a Paradip fertiliser plant?', a: 'Do not assume so. Phosphoric and sulphuric acid need the material named by the process designer. Use SS 316L nipples for water and utilities.' },
      { q: 'Which grade should Bhubaneswar hospitals choose?', a: 'SS 304 for risers, plant rooms and lines behind walls. Use SS 316 on exposed roofs, because wind-driven rain here can carry salt from the coast.' }
    ]
  }
};
