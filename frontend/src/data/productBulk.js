// Bulk-buying notes for each product, shown on the product page and in the category comparison table.
// pick: when to choose it. po: a sample order line. plan: how to plan a large order.
// avoid: costly order mistakes. check: what to check when the goods arrive.
const note = (pick, po, plan, avoid, check) => ({ pick, po, plan, avoid, check });

export const productBulk = {
  // SS nipples
  'ss-barrel-nipple': note(
    'Two fittings need a fixed gap between them',
    'SS 316 barrel nipple, 1" NB x 100 mm overall, Sch 40, BSPT both ends, 500 pcs, with EN 10204 3.1 certificate',
    'Barrel nipples are cut from 6 m pipe, so length drives the price. One pipe gives about 57 pieces at 100 mm if each cut and facing uses 5 mm. If your drawings allow it, bring odd lengths such as 95, 98 and 102 mm down to one length. You get a longer run, less scrap and one bin in the store.',
    ['Quoting the length between threads. Suppliers cut to overall length, end to end.', 'Leaving out the schedule. Sch 40 and Sch 80 look the same from outside once fitted.', 'Asking for "BSP" without saying taper (BSPT) or parallel (BSPP).'],
    ['Measure overall length on a few pieces from every box, not only the top layer.', 'Weigh ten pieces and compare with the chart below. A light batch points to a thinner wall.']
  ),
  'ss-hex-nipple': note(
    'You need spanner grip in a tight space',
    'SS 304 hex nipple, 1/2" x 1/2", BSPT both ends, 1,000 pcs, state hex size across flats',
    'Hex nipples are turned from solid hex bar, so most of the cost is bar weight and machine time. Small sizes run fast and suit large lots. Above 1-1/2" a lot of bar becomes swarf, so compare the price with a barrel nipple before you fix the design. Group equal sizes across machines to order one bigger lot.',
    ['Assuming every maker uses the same hex. Thread standards do not fix the size across flats, so state it if a socket or box spanner must fit.', 'Ordering a hex nipple where the ports sit almost touching. The hex itself takes up space.', 'Buying on thread size alone without checking the bore, which can be smaller than pipe bore.'],
    ['Check that the hex is centred between the two threads.', 'Try a sample of each box in a ring gauge or a known good port.']
  ),
  'ss-close-nipple': note(
    'Two fittings must sit almost face to face',
    'SS 304 close nipple, 3/4" NB, Sch 40, NPT both ends, 35 mm long, 300 pcs',
    'A close nipple is nearly all thread, so there is little metal to save and thread quality decides its life. Buyers of manifolds and panels usually need the same two or three sizes again and again. Fix one length per size and place a repeat order against it. Add spares, because threads are often damaged when a close nipple is taken out.',
    ['Leaving the length open. NPT and BSP close nipples are often made to different lengths.', 'Planning to grip it with a pipe wrench. There is no plain section, so fitters need a nipple holder.', 'Using Sch 40 on a vibrating skid. The whole body is weakened by thread, so consider Sch 80.'],
    ['Look for full, sharp threads in the middle, where the two cuts meet.', 'Check that caps or sleeves cover both ends, since there is no plain body to protect them.']
  ),
  'ss-reducing-nipple': note(
    'A round-body step between two pipe sizes',
    'SS 316 reducing nipple, 1" x 1/2", Sch 80, BSPT both ends, 90 mm overall, 200 pcs',
    'Every size pair is a separate set-up, so ten pairs of 50 pieces cost more than three pairs of 170. List the pairs your plant uses, then remove the ones a stocked nipple and reducing coupling could cover. Check the flow table below before you standardise on a large step. Going from 1" to 1/2" makes the water move almost three times faster.',
    ['Writing 1/2" x 1" on one line and 1" x 1/2" on the next. Put the larger size first every time.', 'Mixing thread standards by accident. If one end is NPT and the other BSPT, say which size gets which.', 'Forgetting that the larger end sets the pressure limit and the smaller end sets the flow.'],
    ['Sort one box by eye. Mixed pairs such as 1" x 3/4" and 1" x 1/2" are easy to confuse.', 'Gauge both ends, because each is cut with a different tool.']
  ),
  'ss-hex-reducing-nipple': note(
    'Stepping down to a gauge, sensor or valve',
    'SS 316 hex reducing nipple, 1/2" BSPT x 1/4" NPT, 250 pcs, 3.1 certificate',
    'Instrument teams use these to join a plant thread to a gauge thread, so the two ends are often different standards. Make a table of instrument ports first: size, standard and quantity. Most plants find that four or five combinations cover nearly everything. Ordering those in one lot is cheaper than buying singles during a shutdown.',
    ['Describing it as a "1/2 to 1/4 adaptor". An adaptor may be female at one end. Say male x male.', 'Not naming the thread on each end when BSP and NPT are mixed.', 'Using one with a heavy gauge on a vibrating line without a support bracket.'],
    ['Check each end with its own gauge. A 1/4" BSPT has 19 threads per inch and a 1/4" NPT has 18.', 'Confirm the bore is clear and free of burrs where the two drills meet.']
  ),
  'ss-threaded-pipe-nipple': note(
    'General pipework in many lengths and walls',
    'SS 304L threaded pipe nipple, 2" NB x 150 mm, Sch 80, NPT both ends, seamless, 120 pcs',
    'This is the item to put on a rate contract, because the same sizes come back every quarter. Split your list by wall first, then size, then length. Heavy walls such as Sch 160 cost far more per piece and are usually needed only on a few lines. Pull those out so they do not raise the price of the whole order.',
    ['Asking for threaded Sch 10. The wall is too thin to cut a standard pipe thread, so use Sch 10 with weld ends only.', 'Writing "seamless or welded" and then rejecting welded pipe on arrival.', 'Leaving lengths in a mix of inches and millimetres.'],
    ['Check the wall at the cut end with a vernier before the lot goes into stock.', 'Match the heat number on the pipe or tag to the certificate.']
  ),
  'ss-long-nipple': note(
    'Reaching through walls, insulation or tank jackets',
    'SS 304 long nipple, 1-1/2" NB x 450 mm, Sch 40, BSPT, 40 mm thread each end, 60 pcs',
    'Weight and freight matter more here than on short nipples. A 600 mm piece in 2" Sch 40 weighs about 3.3 kg, so 100 pieces come to roughly 330 kg. Give the thread length you need at each end, not just the total. If the nipple passes through a wall, allow for the wall, the insulation and the spanner space.',
    ['Not saying how much of the length must be threaded.', 'Using one long nipple as a support. It should carry fluid, not the weight of a valve.', 'Ordering before the insulation thickness is fixed, then finding every piece too short.'],
    ['Roll a few pieces on a flat surface to check that they are straight.', 'Look at the ends for dents. Long pieces get knocked in loose loads.']
  ),
  'ss-hose-nipple': note(
    'Joining flexible hose to a threaded port',
    'SS 316 hose nipple, 1" BSPT male x 25 mm hose tail, 300 pcs, tail length 45 mm',
    'Two sizes decide this part: the thread and the hose bore. They do not always match, so a 1" thread may need a 25 mm or a 32 mm tail. List your hoses by inside diameter, then pair each with its port. Dairies, tanker builders and wash-down contractors usually settle on a handful of pairs and reorder those.',
    ['Giving only the thread size and assuming the tail will suit the hose.', 'Measuring the outside of the hose. The tail fits the inside.', 'Ordering tails too short for two clamps on suction or pressure hose.'],
    ['Push a cut piece of your own hose onto a sample. It should need firm hand force.', 'Feel the barbs for sharp edges that could cut the hose lining.']
  ),
  'ss-welded-nipple': note(
    'Adding a threaded outlet to a tank or header',
    'SS 316L weld nipple, 1" NB x 75 mm, Sch 80, one end NPT, other end bevelled 37.5°, 150 pcs',
    'Tank and skid builders often call this a TOE nipple, meaning threaded one end. Order the L grade, since the plain end will be welded. Buy the nipples and the tank plate to the same grade so one weld procedure covers both. Ask for the thread end to be capped, because weld spatter ruins threads.',
    ['Leaving out the weld end. Square cut and bevelled ends need different fit-up.', 'Ordering SS 304 where the weld will see corrosive fluid. Choose 304L or 316L.', 'Welding after a sensor or PTFE seal is fitted. Weld first, then assemble.'],
    ['Check the bevel angle and that the root is not knife-sharp.', 'Keep heat numbers with each lot, as your weld records may need them.']
  ),
  'ss-316-nipple': note(
    'Salt air, chlorides, brine or chemical dosing',
    'SS 316L barrel nipple, 1/2" NB x 75 mm, Sch 80, NPT both ends, 400 pcs, 3.1 certificate showing Mo',
    'SS 316 costs more than SS 304, so buy it for the lines that need it and not for the whole plant. Mark up your line list with chloride, coastal and dosing duties. Many buyers find 316 is needed on a minority of points. Ask whether the material is dual certified 316/316L, which covers both threaded and welded use from one stock.',
    ['Accepting "SS 316" on an invoice without a certificate that shows 2 to 3% molybdenum.', 'Storing it in the same open bin as SS 304. Nobody can tell them apart by eye.', 'Expecting 316 to survive hot seawater or strong hydrochloric acid. Those need another alloy.'],
    ['Use a molybdenum spot test or a PMI gun on samples from each box.', 'Paint-mark or tag the lot before it leaves the receiving area.']
  ),
  'ss-304-nipple': note(
    'Clean water, steam, air and food lines inland',
    'SS 304 barrel nipple, 3/4" NB x 100 mm, Sch 40, BSPT both ends, 1,000 pcs',
    'For most inland plants this is the default stock grade. A useful way to start is with your last twelve months of issues from the store, sorted by size. The top six sizes usually make up most of the quantity. Order those in volume and keep the slow sizes as small top-ups.',
    ['Paying for 304 and receiving 201 or 202. Ask for a certificate with nickel of 8% or more.', 'Using a magnet as proof. Threading can make genuine 304 slightly magnetic.', 'Fitting 304 on borewell or pool lines with high chloride, where it can pit.'],
    ['Compare nickel and chromium on the certificate with the grade table below.', 'Look for rust spots from carbon steel dust. Clean them off before storage.']
  ),
  'ss-bsp-nipple': note(
    'Indian, UK and European pumps, valves and plumbing',
    'SS 304 hex nipple, R 1" x R 1" (BSPT, ISO 7-1), 600 pcs',
    'BSP is two threads in one name. R marks the taper thread that seals on the thread itself. G marks the parallel thread that seals on a washer or O-ring at the face. Go through your equipment manuals and split the order into R and G before you ask for a price. One wrong letter can turn a full carton into scrap.',
    ['Writing only "BSP" on the purchase order.', 'Fitting a G (parallel) nipple in a taper port and adding more tape to stop the leak.', 'Forgetting to order sealing washers with parallel-thread nipples.'],
    ['Use a 55° pitch gauge, then a ring gauge for the taper.', 'On parallel threads, check that the sealing face is flat and unmarked.']
  ),
  'ss-npt-nipple': note(
    'American, oil and gas, and imported equipment',
    'SS 316 pipe nipple, 1/2" NPT x 1/2" NPT, 60 mm, Sch 80, ASME B1.20.1, 500 pcs',
    'NPT demand often comes with a project specification, so read that first. It may fix the schedule, the certificate type and even the brand of sealant. Skid builders who export should keep NPT and BSP in separate, labelled bins. The two standards share 14 threads per inch at 1/2" and 3/4", which is where most mix-ups happen.',
    ['Treating NPT and NPTF as the same. NPTF is a dry-seal thread with its own gauges.', 'Ordering Sch 40 for small-bore hydrocarbon lines when the project calls for Sch 80.', 'Over-tightening to cure a leak. The taper can split a thin female fitting.'],
    ['Use an L1 ring gauge. The standard allows one turn either side of flush.', 'Look for torn thread crests, which are common on badly cut stainless.']
  ),

  // MS nipples
  'ms-barrel-nipple': note(
    'Fire, air and utility lines on a tight budget',
    'MS barrel nipple, 2" NB x 100 mm, IS 1239 heavy class, galvanised, BSPT, 800 pcs',
    'Fire-fighting and water contractors buy these by the thousand, so decide the coating before anything else. If threads are cut after galvanising, the threads are bare steel. If they are cut first, zinc sits on the threads. Say which you accept. Match the pipe class to the main line, because a medium-class nipple in a heavy-class line is the weak link.',
    ['Writing "GI nipple" without the pipe class.', 'Welding galvanised pieces on site, which burns the zinc and gives off harmful fumes.', 'Leaving cartons in the open. Black MS shows rust within days in humid weather.'],
    ['Check wall thickness against the class you ordered, using the chart below.', 'Look for zinc lumps in the bore and on the first threads.']
  ),
  'ms-hex-nipple': note(
    'Hydraulic, lubrication and machine lines kept dry',
    'MS hex nipple, 3/8" BSPP x 3/8" BSPP, zinc plated, 2,000 pcs',
    'Machine builders use these in steady monthly quantities. That makes a yearly rate with scheduled deliveries worth asking for. Fix the plating, the thread and the hex size once, on a drawing with a revision number. Then every batch is made to the same sheet, and your assembly line is not surprised.',
    ['Using a general-purpose nipple on high-pressure hydraulics. Give the working pressure and have it checked.', 'Not allowing for plating thickness on close parallel threads.', 'Mixing plated and plain parts in one bin.'],
    ['Screw a plated sample into a real port, since plating can tighten the fit.', 'Check for oil film on unplated parts. Dry MS parts rust in transit.']
  ),
  'ms-close-nipple': note(
    'Sprinkler, boiler and valve-bank joints with no gap',
    'MS close nipple, 1" NB, heavy class, black, BSPT, 38 mm long, 1,500 pcs',
    'Site losses are higher on this part than on longer nipples. Threads get crushed by wrenches and pieces go missing on scaffolding. Contractors normally add a few percent to the count. Order by floor or by riser if you can, and ask for each lot to be bagged that way so the fitting team is not sorting on site.',
    ['Choosing light-class pipe. Threading removes metal and leaves very little wall.', 'Mixing black and galvanised pieces in one wet system.', 'Assuming the length. Give it in millimetres.'],
    ['Check the thread runs cleanly from both ends without a crushed centre.', 'Count by weight: weigh 20 pieces, then the carton.']
  ),
  'ms-reducing-nipple': note(
    'Size changes in painted or galvanised MS lines',
    'MS reducing nipple, 1-1/2" x 1", medium class, galvanised, BSPT, 400 pcs',
    'Reducing sizes tend to be ordered late, after the main pipe is already on site. Take them off the drawing at the same time as the pipe. Pump rooms and risers usually account for most of them. The table below shows how much faster the fluid moves after each step, which helps you avoid noisy or eroded lines.',
    ['Stepping down more than two sizes in one piece without checking flow.', 'Using it on pump suction with a sudden step that traps air.', 'Ordering black reducers for a galvanised line, then painting to hide the difference.'],
    ['Check the size stamp or tag on each bag, larger size first.', 'Look inside for burrs or zinc drips at the step.']
  ),

  // Brass nipples
  'brass-barrel-nipple': note(
    'Water, gas and air lines that need some length',
    'Brass barrel nipple, 1/2" x 60 mm, BSPT both ends, CW617N, nickel plated, 1,000 pcs',
    'Brass is priced off the metal market, so quotes are often valid for a short time. Have the drawing, plating and quantity settled before you ask, then you can confirm while the rate holds. Long brass nipples use more bar and tube than the count suggests, so compare two lengths before you fix the design.',
    ['Using brass near ammonia, which can crack it under stress.', 'Tightening like steel. Brass threads strip sooner.', 'Skipping the lead question for drinking-water lines.'],
    ['Check plated threads with a gauge after plating, not before.', 'Look for fine lengthwise cracks on drawn tube pieces.']
  ),
  'brass-hex-nipple': note(
    'Regulators, gauges and air tools',
    'Brass hex nipple, 1/4" x 1/4" BSPT, IS 319, natural finish, 5,000 pcs',
    'Small brass hex parts run quickly on automatic lathes, so price falls clearly with quantity. If you use 1,000 a month, ask for one price at 1,000 and one at 5,000 with split deliveries. Fix the hex size to a spanner your fitters already carry, such as 14, 17 or 19 mm.',
    ['Changing the hex or bore between batches without a new drawing revision.', 'Specifying plating for parts hidden inside a panel, where it adds only cost.', 'Mixing taper and parallel threads in one carton.'],
    ['Check for burrs at the cross-over between bore and face.', 'Weigh count a carton, since small parts are rarely counted by hand.']
  ),
  'brass-close-nipple': note(
    'Tight water-meter and valve assemblies',
    'Brass close nipple, 3/4" BSPP, 32 mm long, CW614N, 2,000 pcs',
    'Meter and valve makers need this part to stop at the same depth every time. The thread length and any stop shoulder matter more than the finish. Send the mating parts with your first enquiry so the length is proven on real pieces. After approval, keep one signed sample as the reference for later lots.',
    ['Ordering by catalogue length when the two ports bottom out early.', 'Leaving no thread for the seal after both sides are engaged.', 'Using soft jaws or pliers to fit it, which marks the crests.'],
    ['Assemble a few with real parts and look at the gap left between them.', 'Check length to your own tolerance, not only the thread.']
  ),
  'brass-reducing-nipple': note(
    'Stepping down in air, gas and plumbing assemblies',
    'Brass reducing hex nipple, 1/2" x 1/4" BSPT, CW617N, chrome plated, 1,500 pcs',
    'The larger end decides the bar size, so a 1/2" x 1/8" part uses almost as much brass as a 1/2" x 3/8". That is why unusual steps do not cost less. Kit builders can save by using one reducing size across several products. Give the supplier the yearly number for that size, not just the first lot.',
    ['Reading 1/2" as 12.7 mm. The thread is close to 21 mm outside.', 'Choosing chrome for hot, damp areas without asking about the nickel layer below it.', 'Drilling the bore larger after delivery, which thins the small end.'],
    ['Check wall left at the small end, where the thread root meets the bore.', 'Inspect plating inside corners of the hex for bare spots.']
  ),

  // SS flanges
  'ss-slip-on-flange': note(
    'Low and medium pressure lines, quick to align',
    'Slip-on flange, 4" NB, Class 150, RF, ASTM A182 F304L, 60 pcs, 3.1 certificate',
    'Slip-on flanges are cheaper to buy and easier to line up than weld neck. They need two welds each, one outside and one inside the bore. On a large project, add that welding time before you decide. Order flanges, gaskets and bolt sets from the same schedule so that a missing size does not hold up a spool.',
    ['Mixing plate-cut flanges with forged A182 flanges on one order without saying so.', 'Ordering to pipe OD in one system and nominal bore in another.', 'Using slip-on where the specification calls for weld neck, such as cyclic or severe duty.'],
    ['Slide one onto your actual pipe before accepting the lot.', 'Read the rim marking: size, class, face, grade and heat number.']
  ),
  'ss-weld-neck-flange': note(
    'High pressure, heat, bending or cyclic duty',
    'Weld neck flange, 3" NB, Class 300, RF, Sch 40S bore, ASTM A182 F316L, 24 pcs',
    'The bore is machined to match one pipe schedule, so the schedule belongs on every line of the order. Weld neck flanges carry more metal and one full butt weld, which can be X-rayed. Projects with several schedules should colour-code them, because a 3" Sch 40S and a 3" Sch 10S flange look the same from the face.',
    ['Leaving out the pipe schedule. This is the most common cause of a query.', 'Ordering RTJ for only one side of a joint.', 'Assuming the hub length is the same in every class.'],
    ['Measure the bore and compare it with your pipe inside diameter.', 'Check the bevel and protect it. A dented bevel means re-machining.']
  ),
  'ss-blind-flange': note(
    'Closing a line, nozzle or manhole',
    'Blind flange, 8" NB, Class 150, RF, ASTM A182 F304, drilled and tapped 1/2" NPT at centre, 6 pcs',
    'Blinds are solid, so they are the heaviest flange in each size and freight can be a real part of the cost. Hydrotest teams need them for a few weeks only. Work out how many you need at the same time rather than one per line, then move them between test packs. Permanent blinds should be listed separately with full certificates.',
    ['Forgetting the vent or drain tapping needed for a hydrotest.', 'Using a thin plate disc as a blind on a pressure line.', 'Not planning lifting holes or a davit on large sizes.'],
    ['Check thickness at several points, not just the outside diameter.', 'Look over the gasket face for deep scratches running outward.']
  ),
  'ss-socket-weld-flange': note(
    'Small-bore high-pressure lines, usually up to 2"',
    'Socket weld flange, 1" NB, Class 300, RF, Sch 80S bore, ASTM A182 F316L, 80 pcs',
    'The pipe sits in a socket and gets one fillet weld outside, so fit-up is quick on small sizes. The bore still follows the pipe schedule. Crevices inside the socket can hold liquid, which is a poor fit for food, pharma and some corrosive services. Sort those lines out before you standardise on this type.',
    ['Pushing the pipe hard against the socket. Leave about 1.5 to 2 mm before welding.', 'Ordering without the schedule and receiving a stepped bore.', 'Using it in crevice-sensitive service.'],
    ['Check socket depth and bore on a sample from each size.', 'Try your pipe in the socket. It should slide in without force or a loose rattle.']
  ),
  'ss-threaded-flange': note(
    'Sites where welding is restricted',
    'Threaded flange, 1-1/2" NB, Class 150, RF, NPT, ASTM A182 F304, 50 pcs',
    'These save hot-work permits, which can matter more than the price of the flange. They suit live plants, temporary lines and small modular skids. Buy matching threaded nipples in the same order and the same thread standard. Then the joint is complete when it reaches the site.',
    ['Not naming the thread. A flange face gives no clue whether it is BSPT or NPT.', 'Using threaded flanges on lines with strong heat cycles or bending.', 'Seal-welding later with PTFE tape still in the thread.'],
    ['Run a plug gauge into a sample from each box.', 'Check that the thread is square to the flange face.']
  ),
  'ss-lap-joint-flange': note(
    'Lines that are opened often or need rotation',
    'Lap joint flange, 6" NB, Class 150, ASTM A182 F304, with A403 WP316L stub ends, 40 sets',
    'The flange does not touch the fluid. Only the stub end does. On a large 316L system you can keep 316L for the stub ends and use a lower-cost flange behind them, if your design engineer agrees. That is the main reason to choose this type in bulk. Always order in sets so flange and stub end counts match.',
    ['Buying flanges without stub ends.', 'Not stating the stub end length: short pattern or long pattern.', 'Fitting a flange with a sharp inner edge against the stub end radius.'],
    ['Check that the inner corner has the right radius for the stub end.', 'Spin the flange on the stub end. It should turn freely.']
  ),
  'ss-orifice-flange': note(
    'Measuring flow with an orifice plate',
    'Orifice flange pair, 4" NB, Class 300, weld neck RF, Sch 40S, ASTM A182 F316, 1/2" NPT taps, with jack screws, 8 pairs',
    'Count these in pairs and tie each pair to an instrument tag number. The plate, gaskets, studs and plugs usually come from different sources, so list who supplies each item. Lead time follows the slowest one. Send the instrument data sheet with the enquiry, because it fixes the tap size and orientation.',
    ['Ordering "8 flanges" when you need 8 pairs.', 'Leaving the pipe schedule off. The bore at the plate affects the reading.', 'Forgetting plugs for the taps that will not be used.'],
    ['Check that the taps line up when the two flanges are bolted.', 'Make sure the tap holes break into the bore without burrs.']
  ),
  'ss-long-weld-neck-flange': note(
    'Vessel and reactor nozzles',
    'Long weld neck flange, 2" bore, Class 300, RF, 9" overall length, ASTM A182 F316L, 12 pcs',
    'Vessel shops use these in place of a flange, a pipe and a weld. You pay for more metal and save one joint and its inspection. Send the nozzle schedule from the vessel drawing instead of a typed list. Lengths, bores and orientation are then taken from one source.',
    ['Not saying whether the length is overall or measured from the hub.', 'Giving a nominal size when the drawing calls for a specific bore.', 'Skipping the material heat records your vessel code requires.'],
    ['Measure bore, hub outside diameter and length on every piece. Quantities are small enough.', 'Check that the heat number is stamped where it will stay visible after welding.']
  ),
  'ss-reducing-flange': note(
    'A size change right at a flanged joint',
    'Reducing flange, 6" x 3" NB, Class 150, slip-on, RF, ASTM A182 F304L, 10 pcs',
    'One reducing flange replaces a flange and a reducer, which helps when there is no straight length to spare. It is a made-to-order part, so allow for that in your programme. The outside, bolt circle and class follow the larger size. The bore follows the smaller pipe.',
    ['Reversing the sizes. State the flange size first, then the bore size.', 'Using it on pump suction, where a sudden step disturbs flow.', 'Leaving out the schedule of the smaller pipe.'],
    ['Check the drilling against the larger flange it will bolt to.', 'Measure the bore against your smaller pipe.']
  ),

  // SS couplings
  'ss-full-coupling': note(
    'Joining two pipes of the same size',
    'SS 304 full coupling, 1" NB, BSPT female both ends, 40 mm long, 800 pcs',
    'There are two very different products under this name. One is a light socket cut from pipe or bar for water and air. The other is a forged Class 3000 coupling for pressure. Decide which each line needs. Buying forged for the whole job is safe but costs more, while a light socket on a pressure line is a risk.',
    ['Asking for a "1 inch SS coupling" and comparing quotes for two different products.', 'Not matching the thread to nipples bought elsewhere.', 'Using taper male threads in a parallel socket on pressure duty without checking.'],
    ['Screw in a nipple from your own stock by hand. It should stop after a few turns.', 'Check both ends are threaded to full depth.']
  ),
  'ss-half-coupling': note(
    'A threaded branch welded onto a pipe or tank',
    'SS 316L half coupling, 1/2" NB, Class 3000, NPT, ASTM A182 F316L, 200 pcs',
    'Tank makers and skid shops use these for every drain, vent, gauge and level switch. Count the tappings on one standard tank, multiply by your build plan and add a small spare quantity. Buy one size up on dirty service so tappings do not block. Keep to one class across the shop to avoid mixing at the weld bench.',
    ['Ordering full couplings and cutting them in half. The cut end may have no plain metal to weld.', 'Choosing a non-L grade for a welded part.', 'Welding with the thread unprotected.'],
    ['Check that the weld end is square and free of thread.', 'Run a plug gauge again after a trial weld to see if heat has closed the thread.']
  ),
  'ss-reducing-coupling': note(
    'Joining two male threads of different sizes',
    'SS 304 reducing coupling, 1" x 3/4", BSPT female both ends, 250 pcs',
    'A reducing coupling goes over two male ends, while a reducing nipple goes into two female ends. Mark the drawing with M or F at each joint before you count. That single step removes most wrong orders. After that, group the sizes and drop any pair used fewer than five times.',
    ['Confusing it with a reducing bush, which is male outside and female inside.', 'Placing it at the top of a horizontal liquid line where air collects at the step.', 'Assuming pairs such as 2" x 1/2" are always on the shelf.'],
    ['Try both ends with known male fittings.', 'Check for a clean step inside, with no loose chips.']
  ),
  'ss-threaded-coupling': note(
    'Pressure lines that must come apart',
    'Threaded coupling, 3/4" NPT, Class 3000, ASTM A182 F316L, ASME B16.11, 400 pcs',
    'ASME B16.11 links class to pipe wall. A threaded Class 3000 fitting pairs with Sch 160 pipe and Class 6000 with double extra strong. On a lighter pipe, the pipe is the limit, not the coupling. Check your line class before paying for 6000.',
    ['Specifying Class 6000 on Sch 40 pipe, which adds cost without adding strength to the line.', 'Leaving the thread as "standard". On forged fittings that normally means NPT.', 'Mixing classes in one bin. Read the marking, not the size.'],
    ['Look for the class, grade and maker mark on the body.', 'Check thread start and depth on both ends.']
  ),
  'ss-socket-weld-coupling': note(
    'Permanent small-bore joints under vibration',
    'Socket weld coupling, 1" NB, Class 3000, ASTM A182 F304L, ASME B16.11, 300 pcs',
    'Socket welds need no bevel and little skill in alignment, so they speed up small-bore work. Under ASME B16.11, Class 3000 socket weld fittings pair with Sch 80 pipe and Class 6000 with Sch 160. That differs from threaded fittings, so do not copy the class across from an old threaded list.',
    ['Welding with the pipe bottomed in the socket. Pull it back about 1.5 to 2 mm.', 'Using them on lines that must drain fully or stay hygienic.', 'Ordering 304 when the welder needs 304L.'],
    ['Check socket bore against your pipe outside diameter.', 'Look for the Class 3000 or 6000 mark and the heat code.']
  ),
  'ss-hex-coupling': note(
    'Gauge, air and panel lines tightened with a spanner',
    'SS 316 hex coupling, 1/4" BSPP female x 1/4" NPT female, 350 pcs',
    'Panel builders like hex couplings because one spanner holds the coupling while another turns the pipe. That saves space and stops the assembly twisting. Fix a short list, such as 1/4", 3/8" and 1/2", in one grade. If you build for export and domestic customers, keep mixed-thread versions under a separate part number.',
    ['Not stating the hex size when couplings sit side by side in a panel.', 'Using a bar-machined hex coupling on Class 3000 duty without a rating.', 'Asking for reducing versions without saying which end is which.'],
    ['Check thread depth at both ends and that the threads do not run into each other.', 'Check that flats are clean and square to the bore.']
  ),
  'ss-extended-coupling': note(
    'Passing a thread through a wall or insulation',
    'SS 304 extended coupling, 1" NB, 150 mm long, BSPT female both ends, 90 pcs',
    'Length is the whole point of this part, so measure the wall, insulation and cladding together and add room for the nut or seal. Building contractors often need two or three lengths for one project. Making them from bar costs more as length grows. Ask for a pipe-based version when pressure allows.',
    ['Giving the wall thickness as the coupling length.', 'Expecting thread along the full length. It is normally cut only at the ends.', 'Forgetting a puddle flange or seal where the wall holds water.'],
    ['Check that both threads are in line by fitting two straight pipes.', 'Measure thread depth at each end against your drawing.']
  ),
  'ss-welded-coupling': note(
    'Leak-free joints that will never be opened',
    'SS 316L weld coupling, 2" NB, Sch 10, square cut ends, 60 mm long, 180 pcs',
    'Buy these from the same schedule and grade as your pipe so the welder sees one wall thickness. Hygienic lines need a smooth inner bore, so say so in the order. For long runs, compare this with a direct butt weld. The coupling helps alignment but adds a second weld to inspect.',
    ['Matching the size but not the schedule.', 'Asking for a threaded coupling "to be welded later". The thread leaves crevices.', 'Not saying whether ends should be square or bevelled.'],
    ['Check inside diameter and ovality on a few pieces.', 'Keep pieces bagged. Iron dust from a mixed workshop causes rust spots.']
  ),
  'ss-forged-coupling': note(
    'Oil, gas, steam and high-pressure plant',
    'Forged full coupling, 1/2" NB, Class 6000, NPT, ASTM A182 F316L, ASME B16.11, 3.1 certificate, 250 pcs',
    'Forged couplings are bought on paperwork as much as on size. Decide the certificate type, marking and any extra tests such as IGC or PMI before you ask for prices, because adding them later resets the quote. Group all forged fittings, including tees and elbows, so that one inspection visit covers them.',
    ['Accepting bar-machined parts where the specification says forged.', 'Adding third-party inspection after the goods are packed.', 'Leaving out the end type: threaded or socket weld.'],
    ['Match each heat code on the fittings to a line on the certificate.', 'Reject pieces with ground-off or missing marks.']
  ),

  // Tubes
  'ss-round-tube': note(
    'Railings, equipment and general lines',
    'SS 304 round tube, 50.8 mm OD x 1.5 mm, ASTM A554, 320 grit, 6 m lengths, 1,200 m',
    'State the quantity in metres and ask for the weight as well. Tube is priced per kg but used per metre, so a thinner wall can look like a cheaper price. Railing contractors should round the design to 6 m or 3 m panels. That can cut offcuts more than any discount.',
    ['Comparing prices per kg without checking the real wall thickness.', 'Asking for "2 inch pipe" when you mean 50.8 mm tube. Two-inch pipe is 60.3 mm outside.', 'Using A554 decorative tube on a pressure line.'],
    ['Measure wall at three points on the cut end.', 'Weigh one 6 m length and compare it with the chart below.']
  ),
  'ss-square-tube': note(
    'Frames, gates and furniture',
    'SS 304 square tube, 40 x 40 x 1.5 mm, satin No. 4, 6 m lengths, 200 pcs, PVC sleeved',
    'Fabricators save most by cutting plans, not by chasing price. List your cut lengths, fit them into 6 m bars and order whole bars. Frames with a visible face also need the weld seam turned inwards, so tell your cutters which side it is on. Keep satin and mirror stock apart, as one scratch ruins mirror.',
    ['Not mentioning corner radius when two tubes must sit flush.', 'Mixing brushed directions on one frame.', 'Ordering thin wall for a frame that will be drilled and tapped.'],
    ['Check squareness and twist by laying a length on a flat floor.', 'Look along the seam side for grinding marks.']
  ),
  'ss-rectangular-tube': note(
    'Beams, conveyor frames and rails',
    'SS 304 rectangular tube, 80 x 40 x 2 mm, 2B finish, 6 m lengths, 90 pcs',
    'A rectangular tube is far stiffer when it stands on its short edge. Used flat, the same bar may need a thicker wall. Conveyor builders should fix the orientation first, then choose the size. One well-chosen section across a machine range beats four slightly different ones on the store rack.',
    ['Writing 40 x 80 on one drawing and 80 x 40 on another.', 'Choosing the wall by habit instead of by span and load.', 'Closing both ends before the inside is cleaned and dried.'],
    ['Measure both sides and the wall. Similar sections get mixed in one bundle.', 'Check for bowing on the long face.']
  ),
  'ss-seamless-tube': note(
    'Pressure, heat, bending and instrument lines',
    'SS 316L seamless tube, 12.7 mm OD x 1.24 mm, ASTM A269, bright annealed, 6 m lengths, 600 m',
    'Seamless costs more than welded, so keep it for pressure, tight bends and codes that demand it. Two words change the price: average wall or minimum wall. Boiler tube to A213 is commonly ordered on minimum wall, while A269 tube is commonly on average wall. State which one your design used.',
    ['Ordering by pipe size and schedule when compression fittings need tube OD.', 'Leaving out hardness limits for tube that will be bent or swaged.', 'Accepting open ends. Dirt inside instrument tube is hard to remove.'],
    ['Check outside diameter with a micrometer if you use compression fittings.', 'Confirm end caps are in place and the certificate lists the right standard.']
  ),
  'ss-welded-tube': note(
    'Structure, railings and low-pressure lines',
    'SS 304 welded tube, 25.4 mm OD x 1.2 mm, ASTM A249, annealed, 6 m lengths, 900 m',
    'The standard matters more than the word "welded". A249 tube is annealed and tested for heat exchangers. A269 is for general service. A554 is for frames and decoration. They can look alike in a rack, so split your list by duty before you ask for one bulk price.',
    ['Buying A554 for a heat exchanger because it was cheaper.', 'Not asking whether the inside weld bead is removed.', 'Assuming all welded tube is annealed.'],
    ['Look inside the bore with a torch for the weld bead.', 'Flatten a short offcut in a vice. The weld should not split.']
  ),
  'ss-capillary-tube': note(
    'Sensing, dosing and instrument lines',
    'SS 316L capillary tube, 1.6 mm OD x 0.5 mm ID, bright annealed, 500 m in coils',
    'A tiny change in bore makes a large change in flow, so the inside diameter and its tolerance matter most. Instrument makers should decide between coils and cut lengths early. Coils waste less, but each piece must be straightened and deburred. Cut lengths cost more per metre and save bench time.',
    ['Giving the outside diameter and wall but not the bore tolerance.', 'Cutting with side cutters, which closes the bore.', 'Storing coils loose, where they kink.'],
    ['Pass clean air or nitrogen through a sample to prove it is open.', 'Check the coil length by weight, using the grams per metre below.']
  ),
  'ss-mirror-polished-tube': note(
    'Visible railings, lifts and shopfitting',
    'SS 304 mirror polished tube, 50.8 mm OD x 1.5 mm, No. 8 finish, PVC sleeved, 150 lengths of 6 m',
    'Order the full project quantity in one lot. Two polishing batches can look different side by side under showroom lights. Add a few spare lengths for cutting errors, because a later top-up may not match. Coastal and poolside jobs should move to SS 316, since rust stains show first on a bright surface.',
    ['Accepting a finish by name only. Approve a physical sample.', 'Removing the PVC sleeve before welding and fixing are finished.', 'Polishing only the outside of a joint and leaving the weld dull.'],
    ['View lengths side by side in daylight before cutting.', 'Check for dents under the sleeve by running a hand along it.']
  ),
  'ms-round-tube': note(
    'Sheds, scaffolding, poles and frames',
    'MS round tube, 48.3 mm OD x 3.2 mm, IS 1161 YSt 210, black, 6 m lengths, 5 tonnes',
    'Structural tube is bought by the tonne, so ask how weight will be billed: actual weighbridge weight or calculated weight. On five tonnes a small difference is real money. Give the yield strength grade from your design. Then plan paint or galvanising, because black tube starts to rust in the yard.',
    ['Leaving out the strength grade and quoting only the size.', 'Swapping water pipe to IS 1239 into a structural design without approval.', 'Galvanising sealed sections without vent holes, which is dangerous.'],
    ['Count lengths per bundle and compare with the bundle tag weight.', 'Check wall on both ends of a few lengths.']
  ),
  'ms-square-tube': note(
    'Gates, racks and light structures',
    'MS square tube, 50 x 50 x 3 mm, IS 4923 YSt 210, 6 m lengths, 300 pcs',
    'Racking and gate makers use two or three sizes heavily. Buying those as full bundles is simpler than a mixed load. Use the chart below to turn pieces into tonnes, then ask for a per-tonne price and a per-piece price together. If one does not match the other, the wall thickness is not what you think.',
    ['Accepting "50 x 50 heavy" without a wall in millimetres.', 'Stacking bundles directly on wet ground.', 'Painting over mill oil, which makes the coating peel.'],
    ['Measure wall away from the weld seam.', 'Check diagonals to confirm the tube is square.']
  ),
  'ms-rectangular-tube': note(
    'Purlins, platforms, skids and trailer frames',
    'MS rectangular tube, 100 x 50 x 4 mm, IS 4923 YSt 240, 6 m lengths, 120 pcs',
    'Heavier sections make transport the hidden cost. A 6 m length of 100 x 50 x 4 mm weighs a little over 50 kg, so 120 lengths need a truck of about 7 tonnes. Combine sections for one project into a single load. Ask for cut-to-length supply if your crane or gate limits the size.',
    ['Ordering 12 m design spans and forgetting that stock is 6 m.', 'Not allowing for weld shrinkage on long skid frames.', 'Mixing YSt 210 and 240 on one job without marking.'],
    ['Check straightness on the long side with a string line.', 'Confirm the grade on the bundle tag and certificate.']
  ),

  // Sheets
  'ss-304-sheet': note(
    'Kitchens, food plants, tanks and panels',
    'SS 304 sheet, 1.5 mm x 1250 x 2500 mm, 2B finish, one side PVC film, 100 sheets',
    'Agree the billing weight before you compare prices. Sheet can be billed on calculated weight or on the weighbridge, and real thickness may sit slightly under nominal within the standard. For 100 sheets that difference adds up. Nesting parts on 1250 mm or 1500 mm width can save more than a lower rate.',
    ['Using gauge numbers. Different gauge systems give different thicknesses, so write millimetres.', 'Accepting SS 202 at a "304 price".', 'Leaving PVC film on in the sun, where the glue bakes on.'],
    ['Measure thickness 20 mm in from the edge with a micrometer.', 'Match the coil or heat number on the sheet to the certificate.']
  ),
  'ss-316-sheet': note(
    'Coastal, chemical and pharma work',
    'SS 316L sheet, 2 mm x 1500 x 3000 mm, 2B finish, 40 sheets, 3.1 certificate',
    'Because 316L costs more, wasted offcuts hurt more. Send your cutting list with the enquiry and ask which stock width leaves the least scrap. Vessel shops should buy sheet, fittings and filler wire for the same grade together. Keep every offcut marked with its heat number, or it becomes unusable for certified jobs.',
    ['Buying 316 for welded tanks when 316L avoids weld-zone corrosion.', 'Cutting on a table still covered in carbon steel dust.', 'Calculating weight with the SS 304 figure. SS 316 is slightly denser.'],
    ['Check molybdenum on the certificate and test one sheet per lot.', 'Inspect both faces for roll marks before cutting.']
  ),
  'ss-perforated-sheet': note(
    'Filters, screens, grilles and guards',
    'SS 304 perforated sheet, 1.5 mm thick, 5 mm round holes at 8 mm pitch, 60° staggered, 1250 x 2500 mm, 60 sheets',
    'Three numbers define this product: hole size, pitch and thickness. Together they set open area, strength and weight, as the table below shows. Ask for a pattern the press already has tools for if your design allows. A small change from 5.2 mm to 5 mm holes can avoid a new tool.',
    ['Asking for holes smaller than the sheet thickness in stainless. Punches break and cost rises.', 'Not stating the plain margin needed around the edge for welding or bolting.', 'Giving open area without hole size.'],
    ['Check hole size and pitch over ten holes, not one.', 'Feel for the burr side and make sure it faces the right way.']
  ),
  'ss-circle': note(
    'Cookware, lids, tank ends and spun parts',
    'SS 304 circle, 300 mm dia x 1.2 mm, 2B, deep-drawing quality, 2,000 pcs',
    'Tell the supplier what happens to the circle next. A lid needs only a clean edge, while a deep pot needs drawing quality or it will crack in the press. Diameter controls scrap, since circles are cut from a strip or square. Moving 5 mm down in diameter may allow one more piece across the width.',
    ['Buying by weight and not checking the piece count.', 'Mixing 304 with 201 or 430 in one press run. They draw differently.', 'Leaving the diameter tolerance open when an automatic feeder is used.'],
    ['Press ten pieces from each lot before releasing the rest.', 'Measure thickness at the centre and edge.']
  ),
  'ss-chequered-plate': note(
    'Ramps, stairs and wet floors that must not slip',
    'SS 304 chequered plate, 3 mm base, five-bar pattern, 1250 x 2500 mm, 45 sheets',
    'Thickness means the base plate, without the raised pattern. Weight is therefore a little higher than plain sheet of the same thickness. Draw the floor panels first, with the pattern running one way. Joints look untidy when it turns, and re-cutting stainless on site is slow.',
    ['Measuring over the pattern and calling it the plate thickness.', 'Choosing diamond on one floor and five-bar on the next.', 'Setting panels on wide supports. Thin plate drums and bends underfoot.'],
    ['Measure between the raised bars.', 'Lay two sheets side by side to confirm that the pattern matches.']
  ),
  'ss-plate': note(
    'Vessels, base plates and heavy machined parts',
    'SS 316L plate, 12 mm x 1500 x 6000 mm, HR annealed and pickled, 4 plates, 3.1 certificate',
    'Plate is heavy and slow to move, so buying profiles cut to size can cost less than buying full plate. A 12 mm plate of 1500 x 6000 mm weighs about 860 kg. Check your crane and floor before you order. For machined parts, add an allowance on thickness, because hot-rolled faces are not flat to machining limits.',
    ['Forgetting machining allowance on both faces.', 'Choosing plasma-cut edges for parts that will be drilled near the edge.', 'Losing the heat number when the plate is cut. Transfer it to each piece first.'],
    ['Check flatness with a straight edge before cutting.', 'Look for laminations on the sheared or cut edge.']
  ),
  'ss-coil': note(
    'Tube mills, press shops and roll forming',
    'SS 304 slit coil, 0.8 mm x 120 mm wide, 2B, 508 mm bore, maximum 1,000 kg per coil, 10 tonnes',
    'Your decoiler decides the order. Give the bore, the maximum outside diameter and the heaviest coil your crane can lift. Slitting width affects yield, because a wide master coil should divide without a leftover strip. Regular users should share a three-month forecast so material can be reserved in the same finish.',
    ['Not stating coil bore. Common sizes are 508 mm and 610 mm.', 'Ignoring burr direction on slit edges, which matters in tube forming.', 'Leaving edge type open: mill edge or slit edge.'],
    ['Check width and thickness at the start and end of each coil.', 'Look for edge damage and telescoping before you cut the straps.']
  ),
  'ss-decorative-sheet': note(
    'Lifts, lobbies, cladding and signs',
    'SS 304 decorative sheet, 1.2 mm x 1220 x 2440 mm, hairline, PVD black, PVC film, 70 sheets',
    'Colour is the risk, so buy the whole area in one batch and keep spare sheets. PVD coating varies slightly between runs. Mark the grain direction on every panel drawing. Installers then hang all panels the same way. Ask for two samples: one to approve and one to keep for comparison.',
    ['Approving colour from a phone photo.', 'Bending or welding after coating without testing first.', 'Using SS 304 outdoors near the sea, where stains show quickly.'],
    ['Compare several sheets under the same light before removing film.', 'Check film direction arrows match across the lot.']
  ),
  'ss-shim-sheet': note(
    'Machine alignment, spacers and gaskets',
    'SS 304 shim, 0.10 mm x 300 mm wide roll, annealed, 50 kg',
    'Shim is bought by weight but used by area. One kilogram of 0.10 mm covers about 1.26 square metres. Temper matters as much as thickness. Soft annealed shim cuts and forms easily, while hard-rolled shim keeps its shape under load. Maintenance teams can order a set of thicknesses, such as 0.05, 0.10, 0.20 and 0.50 mm.',
    ['Leaving out temper and receiving springy material for hand cutting.', 'Stacking many thin shims in place of one thicker piece.', 'Handling thin rolls without gloves. The edges cut skin.'],
    ['Measure with a micrometer that has a light ratchet.', 'Look for creases near the core of the roll.']
  ),

  // Brass parts
  'brass-turned-parts': note(
    'Repeat round parts to your drawing',
    'Brass turned spacer to drawing BT-104 rev B, CW614N, nickel plated, 20,000 pcs in 4 lots',
    'Design around standard bar and you save metal on every piece. A 19.2 mm part needs 20 mm bar, while a 20.5 mm part needs the next size up. Brass swarf has resale value, so ask whether the quote allows for it. Give the yearly quantity and the lot size separately, because set-up cost is spread over the lot.',
    ['Putting ±0.01 mm on every dimension. Mark only the fits that need it.', 'Forgetting plating thickness on threads and press fits.', 'Changing a drawing without changing its revision letter.'],
    ['Check the critical sizes on a sample from the start, middle and end of the lot.', 'Keep a signed first-off sample for the next batch.']
  ),
  'brass-fittings': note(
    'Plumbing, gas and pneumatic assemblies',
    'Brass elbow 90°, 1/2" BSPT male x female, CW617N forged, nickel plated, 3,000 pcs',
    'A fittings order goes wrong in the detail, so use one row per item: type, size, gender at each end, thread and finish. Kit makers can cut the list by using one elbow with a nipple instead of three special elbows. Ask for bags of 50 or 100 marked with your part number to save counting on the line.',
    ['Writing "1/2 elbow" without male or female ends.', 'Treating a plumbing fitting as rated for gas or hydraulic duty.', 'Using one finish name for both chrome and nickel.'],
    ['Air-test a sample under water if the parts will carry gas or air.', 'Check forged bodies for folds near the threads.']
  ),
  'brass-bushes': note(
    'Light bearings, sleeves and thread reducers',
    'Brass plain bush, 25 mm bore x 32 mm OD x 30 mm, CW614N, bore after fitting H7, 1,000 pcs',
    'A bush bore closes slightly when it is pressed into a housing. Say whether your bore size applies before or after fitting. That one note prevents most rejected lots. For real bearing loads, ask whether a bronze would last longer, as free-cutting brass suits light, slow duty.',
    ['Giving bore and outside diameter without a tolerance on either.', 'Calling a threaded reducing bush and a bearing bush by the same name.', 'Leaving out oil grooves or holes until after the first lot.'],
    ['Press three samples into a real housing and measure the bore again.', 'Check that the ends are square and chamfered for easy entry.']
  ),
  'brass-nuts': note(
    'Electrical, marine and non-magnetic assemblies',
    'Brass hex nut, M10, ISO 4032, 16 mm across flats, tin plated, 25,000 pcs',
    'DIN 934 and ISO 4032 nuts are not the same at every size. M10 is 17 mm across flats in one and 16 mm in the other, and M12 also differs. Assembly lines with fixed sockets should name the standard on every order. The table below shows both. Large lots are normally counted by weight.',
    ['Ordering "M10 nut" and finding the socket does not fit.', 'Using brass nuts at steel bolt torque.', 'Choosing plain brass for outdoor terminals where tin plating helps the joint.'],
    ['Weigh 100 pieces, then use that figure to check the count per bag.', 'Run a go/no-go plug gauge after plating.']
  ),
  'brass-washers': note(
    'Terminals, sanitary joints and light sealing',
    'Brass flat washer, M8, DIN 125, 8.4 x 16 x 1.6 mm, tin plated, 50,000 pcs',
    'Washers are cheap each and expensive to miscount. Order by thousands and use the weight table below to check delivery. If a washer must seal, send the port size and pressure too, because a flat washer and a sealing washer are different parts. Custom sizes need a press tool, so spread that cost over a yearly quantity.',
    ['Giving only the bolt size. Inside, outside and thickness all matter.', 'Using a spring washer in brass where vibration is severe.', 'Specifying thickness tighter than the strip standard allows.'],
    ['Weigh 1,000 pieces and compare with the chart.', 'Check for burrs on one face and curved edges from blunt tools.']
  ),
  'brass-inserts': note(
    'Strong threads in plastic, wood or resin',
    'Brass insert, M4 x 8 mm, diamond knurled, 5.6 mm OD, heat-set, 40,000 pcs',
    'The plastic decides how well an insert holds. Before you buy 40,000, fit a few in your real material and test pull-out and twist. Moulders should share the core pin size as well, so the hole and the insert are designed together. Settle on one length per thread to keep feeding equipment simple.',
    ['Copying hole sizes from another insert maker. Knurl diameters vary.', 'Choosing a heat-set insert for a thermoset plastic that will not melt.', 'Letting the insert stand above the surface, so the screw pulls it out.'],
    ['Check thread, length and knurl diameter on samples from several bags.', 'Look for swarf inside blind threads.']
  ),
  'brass-cable-glands': note(
    'Sealing cable into panels, motors and boxes',
    'Brass cable gland, M25 x 1.5, double compression, armoured cable 14 to 18 mm OD, nickel plated, with locknut and washer, 600 pcs',
    'Panel builders should list cables first and glands second. The gland must suit the measured outside diameter of the cable, not its core size. Two brands of the same cable can differ by a millimetre or more. Decide what each set includes, since locknuts, earth tags and shrouds are often priced apart.',
    ['Choosing a gland by the hole in the panel and ignoring the cable.', 'Using single compression on armoured cable that needs its armour clamped.', 'Mixing PG and metric threads. The table below shows how close some sizes are.'],
    ['Fit a sample on your cable and pull it by hand after tightening.', 'Count locknuts, washers and seals per bag, not just gland bodies.']
  ),
  'brass-terminals': note(
    'Meters, switchgear, batteries and appliances',
    'Brass stud terminal, M6 x 30 mm, IS 319, tin plated, 15,000 pcs',
    'Give the current, the cable size and the tightening torque with your drawing. Brass carries far less current than copper of the same size, so heat rise has to be checked in your own assembly. Ask for plating thickness in microns. Then every lot can be measured against the same number.',
    ['Swapping copper for brass without a temperature-rise test.', 'Writing "tin plated" with no thickness.', 'Leaving sharp thread starts that cross-thread on the line.'],
    ['Check plating thickness on the contact face, not on the hex.', 'Torque a few samples to your limit and look for stripped threads.']
  ),

  // Custom manufacturing
  'custom-metal-fabrication': note(
    'Assemblies that need several processes',
    'Machine base frame to drawing MF-220 rev C, MS 50 x 50 x 3 mm, powder coated RAL 7035, 40 nos.',
    'Large fabrication orders run smoothly when the first piece is approved before the rest are cut. Build that step into your dates. Break the order into sub-assemblies if your site has a small gate or no crane. Mark the dimensions that mate with other parts, so inspection time goes where it matters.',
    ['Sending a 3D model with no drawing of tolerances or welds.', 'Leaving paint or coating colour until the parts are ready.', 'Adding holes by phone. Update the drawing and its revision.'],
    ['Trial-fit the first piece on the real machine.', 'Check diagonals, hole centres and coating before unloading the full lot.']
  ),
  'prototype-development': note(
    'Proving a design before you commit',
    'Prototype valve bracket to STEP file VB-07, SS 304, laser cut and bent, 5 nos., with dimension report',
    'Treat the prototype as a rehearsal for the bulk order. Tell the supplier the expected yearly quantity at the start, so the part is made in a way that can scale. A bracket cut from solid may prove the shape and still be the wrong process for 10,000 pieces. Record every change before the pilot batch.',
    ['Testing in a different grade or thickness from the final part.', 'Approving by eye without writing down measured sizes.', 'Skipping a pilot lot between five pieces and five thousand.'],
    ['Measure the features that caused concern in design review.', 'Note what the fitter had to adjust by hand, then fix it on the drawing.']
  ),
  'mass-production': note(
    'The same part, month after month',
    'Turned and tapped bush to drawing PB-31 rev D, SS 304, 60,000 pcs a year, 5,000 a month',
    'Ask for two prices: one for the full quantity in a single lot and one for a yearly quantity with monthly call-offs. The second frees your cash and store space. Agree how design changes, rejected lots and metal price moves will be handled before the first delivery. Those three points cause most disputes later.',
    ['Giving a forecast as if it were a firm order.', 'Not naming who pays for tools and who owns them.', 'Setting no sampling plan, so every delivery becomes an argument.'],
    ['Use an agreed sampling plan, such as ISO 2859-1, on each lot.', 'Track rejects by month. A slow rise usually means tool wear.']
  ),
  'sheet-metal-fabrication': note(
    'Panels, covers, trays and enclosures',
    'Control panel box to drawing CP-600 rev A, CRCA 1.6 mm, powder coated, 150 nos.',
    'Bends set the price more than the outline does. Use one inside radius and one thickness across a product family, and the press brake keeps the same tools. Check that flat blanks fit a 1250 x 2500 mm sheet with little waste. Changing a box by 20 mm can give one more blank per sheet.',
    ['Placing holes too close to a bend, where they stretch.', 'Forgetting coating thickness on sliding or slotted joints.', 'Asking for tight tolerance across several bends.'],
    ['Assemble one full set, with doors and gaskets, before accepting the lot.', 'Check coating at inside corners and cut edges.']
  ),
  'laser-cutting': note(
    'Flat profiles with no tooling cost',
    'Laser-cut gusset to DXF G-14, SS 304, 5 mm, 1,200 pcs, deburred one side',
    'Laser cost follows cut length and the number of holes, not just weight. Sharing one cut line between neighbouring parts and removing small decorative holes can lower the price. Send clean DXF files at 1:1 scale, with quantity and grade in the file name. For 1,000 pieces and more, also ask for a punched or pressed price.',
    ['Sending a DXF with double lines, which the machine cuts twice.', 'Drawing holes much smaller than the plate thickness.', 'Not saying whether sizes are before or after powder coating.'],
    ['Check one part from the first and last sheet.', 'Run a finger under the edge for dross, then confirm the count.']
  ),
  'press-components': note(
    'Thin parts in very large numbers',
    'Pressed clip to drawing PC-18 rev B, SS 304, 0.8 mm, 100,000 pcs a year, tool cost quoted separately',
    'Press work has one fixed cost, the tool, and a low cost per piece. Divide the tool cost by your honest yearly quantity to see if it beats laser cutting. Settle who owns, stores and maintains the tool in writing. Simple changes such as a wider slot are cheap before the tool is hardened and costly after.',
    ['Freezing the design before testing laser-cut samples.', 'Leaving the burr side off the drawing.', 'Accepting a tool price with no stated tool life.'],
    ['Check the first-off part and the last-off part of each run.', 'Look for cracks at tight bends, across the grain of the sheet.']
  ),
  'welding-fabrication': note(
    'Tanks, hoppers, frames and skids',
    'Welded hopper to drawing WH-09 rev A, SS 304L, 4 mm, internal welds ground smooth, 12 nos.',
    'Weld finish is a large part of the price, so say where it matters. Product-contact welds may need grinding and passivation, while outside welds can be cleaned and left. If your customer needs qualified procedures or welders, name the code in the enquiry. It cannot be added after the work is done.',
    ['Writing "good quality weld" in place of a symbol and size.', 'Asking for full welds everywhere, which distorts thin sheet.', 'Not planning lifting points and transport size.'],
    ['Fill tanks with water and leave them before release.', 'Check key dimensions after welding, since heat pulls parts out of line.']
  ),
  'surface-finishing-polishing': note(
    'A matched finish across many parts',
    'Mirror polishing of SS 304 handrail brackets, No. 8 finish, 800 nos., free-issue parts',
    'Agree a sample board before bulk work begins. Words such as "mirror" and "matt" mean different things to different people. Hygienic equipment should state roughness as an Ra value in microns. Polishing removes metal, so tell the finisher about threads, sealing faces and tight bores that need masking.',
    ['Expecting polish to hide deep scratches or weld undercut.', 'Sending mixed grades in one passivation batch.', 'Packing polished parts without separators.'],
    ['Compare parts with the approved sample under one light.', 'Use a roughness tester where the drawing gives an Ra limit.']
  ),

  // CNC machining
  'cnc-turning': note(
    'Round parts, threads and bores',
    'Turned pin to drawing TP-55 rev C, SS 316, 16 mm dia x 80 mm, h7 on two diameters, 3,000 pcs',
    'Turning is quickest when the part comes off one bar in one clamping. Ask whether a groove, undercut or back chamfer forces a second operation. Removing it may lower the price more than extra quantity. Give bar-size freedom as well. If 16 mm bar can stay unmachined, one pass disappears.',
    ['Placing a tight tolerance on a diameter that touches nothing.', 'Specifying sharp internal corners. A small radius is normal.', 'Leaving the thread run-out unmarked on the drawing.'],
    ['Check the two or three critical diameters on a sample from each tray.', 'Look for a leftover pip on the parted face.']
  ),
  'cnc-milling': note(
    'Blocks, slots, pockets and plates',
    'Milled mounting block to drawing MB-12 rev B, aluminium 6082, 120 x 80 x 25 mm, 500 pcs',
    'Count the set-ups. Each time a block is turned over, cost and error go up. A design with all features on two faces is cheaper than one with small holes on five. Choose pocket corner radii that suit common cutters, such as 5 mm or more, and avoid deep narrow slots.',
    ['Drawing square internal corners that a round cutter cannot make.', 'Forgetting flatness on faces that seal or carry load.', 'Buying blocks sawn too close to final size.'],
    ['Check flatness and hole centres on a surface plate.', 'Confirm all edges are deburred, including inside the pockets.']
  ),
  'cnc-machined-components': note(
    'Parts that need turning, milling and tapping',
    'Pump spindle set to drawings PS-01 to PS-06, SS 316, 200 sets, with inspection report on 5 pcs per lot',
    'Order complete sets if the parts are assembled together. You then receive matched quantities, and shortages show up at once. Add a simple table to the enquiry with drawing number, revision, material, finish and quantity. Suppliers price from that table, and gaps in it turn into days of emails.',
    ['Sending several revisions of the same drawing.', 'Asking for a full report on every piece, which slows delivery and adds cost.', 'Leaving finish to the shop.'],
    ['Assemble one set before releasing the lot to stores.', 'Compare the report with your own measurement on the same piece.']
  ),
  'vmc-machining': note(
    'Accurate hole patterns and prismatic parts',
    'Manifold block to drawing HM-08 rev A, MS, 150 x 100 x 60 mm, 12 ports 1/4" BSPP, 250 pcs',
    'A dedicated fixture pays off on repeat work. It holds several parts at once and gives the same position every time. Ask for the fixture cost as its own line, then see how it affects the piece price at 250 and at 1,000. Send castings early if you supply them, so the clamping can be proved.',
    ['Dimensioning holes from a rough cast edge.', 'Calling for position tolerance without naming a datum.', 'Drilling cross ports without a plan to remove burrs inside.'],
    ['Pass a wire or air through every cross hole.', 'Check hole pattern with a simple go gauge made for the mating part.']
  ),
  'cnc-drilling': note(
    'Many holes in the right place',
    'Drilling and tapping of base plate BP-30, MS 16 mm, 24 holes M12 x 1.75, 180 plates',
    'Hole count, depth and tool changes set the price. Using one hole size where three are drawn saves two tool changes per plate. Reamed holes cost more than drilled ones, so keep H7 for dowels and bearings. The table below gives the limits. Clearance holes can stay loose.',
    ['Asking for H7 on bolt holes.', 'Specifying full thread to the bottom of a blind hole. Leave room for the tap.', 'Ignoring drill breakthrough on angled faces.'],
    ['Test reamed holes with a go/no-go plug.', 'Check thread depth with a bolt of the real length.']
  ),
  'cnc-thread-cutting': note(
    'Pipe, metric and unified threads to gauge',
    'External thread cutting on customer shafts, M30 x 2-6g, 60 mm long, 400 pcs, gauge report per lot',
    'Say who supplies the blanks. If you do, include spare pieces for setting, usually two or three per size. Give the full thread call-out with pitch and fit, such as M30 x 2-6g. Long lots wear the tool, so ask how often parts are gauged, and match that to the risk in your assembly.',
    ['Writing M30 with no pitch. Coarse is 3.5 mm and fine may be 2 mm.', 'Plating after threading without leaving room for it.', 'Mixing BSP and NPT blanks in one crate.'],
    ['Use go and no-go gauges on the first, middle and last parts.', 'Check that the lead-in chamfer is there, since it prevents cross-threading.']
  ),
  'precision-shafts-bushes': note(
    'Matched shafts and sleeves that must fit',
    'Pump shaft to drawing SH-77 rev E, SS 410 hardened, 32 mm h7 x 420 mm, keyway to DIN 6885, 100 pcs',
    'Order the shaft and bush together if they run as a pair. One supplier then controls the clearance. Give the fit, such as H7/g6, and not only two sizes. Long thin shafts bend when keyways are cut, so ask for straightness to be checked last. Hardened parts need grinding allowance, which must be planned at the start.',
    ['Leaving out run-out between bearing seats.', 'Specifying hardness without the depth or the area.', 'Packing shafts loose. One dent on a bearing seat scraps the part.'],
    ['Check run-out between centres or on V-blocks.', 'Fit a real bearing or bush by hand on a few pieces.']
  ),
  'multi-axis-cnc-machining': note(
    'Angled ports and complex shapes in one clamping',
    'Impeller to STEP file IM-05, aluminium, 180 mm dia, 5-axis, 30 pcs, with CMM report on first piece',
    'This route costs more per hour, so use it when it removes several set-ups or when angles must line up exactly. Send both the 3D model and a 2D drawing. The model gives the shape and the drawing gives the limits. For larger lots, ask whether a casting plus light machining would cost less.',
    ['Using 5-axis for parts with only two worked faces.', 'Leaving surface finish off curved faces, where it drives machine time.', 'Assuming the model shows the tolerance.'],
    ['Ask for measured points on the angled features.', 'Check wall thickness where two cuts come close.']
  ),
  'custom-cnc-fasteners': note(
    'Studs, bolts and pins you cannot buy off the shelf',
    'Double-end stud, M16 x 2 x 140 mm, 40 mm thread each end, SS 316, 1,200 pcs, 3.1 certificate',
    'First check whether a standard bolt would work with a small design change. Standard fasteners are made by forging and rolling, which is far cheaper than machining at high volume. Machined fasteners suit special lengths, heads and grades. If strength matters, give the property class and not just the material name.',
    ['Writing "SS bolt" with no grade or strength class.', 'Expecting a machined thread to equal a rolled thread in fatigue.', 'Fitting stainless nuts dry. Use anti-seize to stop galling.'],
    ['Check length under the head, not overall.', 'Run a matching nut by hand along the full thread.']
  )
};
