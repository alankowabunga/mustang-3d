// 英文內容。零件以 id 對應 data.js；導覽與車況依相同順序對應。
const EN_SYS = { body: 'Body panels', glass: 'Glass and trim', unibody: 'Body structure', cabin: 'Interior and controls', engine: 'Engine core', valve: 'Valves and timing', oil: 'Lubrication', fuel: 'Fuel and intake', elec: 'Ignition and electrical', cool: 'Cooling and heating', exh: 'Exhaust', clutch: 'Clutch', trans: 'Transmission', final: 'Driveshaft and rear axle', susp: 'Suspension', steer: 'Steering', brake: 'Brakes', wheel: 'Wheels and tires' };
// id | 功能與運作 | 復車時看什麼
const EN_RAW = `
fender|Covers the front wheel and joins the nose to the door. It bolts to the inner apron and radiator support, so it can be replaced on its own.|Mud collects behind the wheel and along the lower rear edge, and rust follows. Look for the body VIN on the driver-side inner apron flange.
door|Hinged at the front edge. The window regulator, latch and glass channels live inside. The side sculpture line runs from the fender straight through the door.|The build sheet calls for opening both door panels in phase one, cleaning out old grease and re-lubricating. Check the drain holes along the bottom.
doorhandle|Pressing the round button pushes a rod that releases the latch inside the door.|The removed pair in the photo fits several model years, so it cannot date the car.
regulator|Turning the crank drives a small gear, a toothed sector and scissor arms that raise the glass.|Old grease hardens and makes the crank heavy. Clean it out and re-grease.
latch|The outside handle, inside handle and lock button all connect here by rods. A pawl grips the striker on the door post.|Confirm both latch positions hold before driving.
doorglass|Pushed by the regulator and guided by channels front and rear.|Check the channel felt and lower seals for hardening.
ventL|A small window that pivots on its own. Before air conditioning, it steered fresh air into the cabin.|Known to be broken. Replacement is listed in phase one.
ventR|Mirror image of the driver-side vent window.|Use it as the reference when replacing the other side. Photograph it before taking anything apart.
quarter|Welded to the body, running from the door to the tail. Fastback panels differ from hardtop ones.|The inner wheel arch and trunk corners rust first. Buy Fastback-specific patch panels.
scoop|Trim at the end of the side sculpture, ahead of the rear wheel. On production cars it is decorative and moves no air.|Chrome trim. The build sheet notes light surface rust on chrome parts.
rockermold|Bright trim that covers the outer face of the rocker panel.|When it comes off, check the rocker behind it for rust.
louver|Unique to the Fastback. With no rear side window, these louvers let cabin air out.|Check the drains and the seal of the inner air box.
headlamp|A 7-inch sealed beam. Filament, reflector and lens are one unit, so you replace the whole lamp.|Check high and low beam, grounds and the harness connector.
turnsignal|Sits below the bumper and doubles as the parking lamp.|A rusty socket ground is a common reason it stays dark.
taillamp|Three vertical bars on each side, a signature of the first Mustang. Shared by the brake, tail and turn functions.|Check the lens, gasket and sockets for water.
seatF|Separate front seats with a steel frame, springs and foam under the cover.|The build sheet calls the black interior near new. On the Survivor route, clean and preserve it first.
seatbelt|A two-point lap belt bolted to the floor.|Webbing loses strength with age. Check the label and the webbing before driving.
sill|A closed box section, and one of the main lengthwise load paths in a unibody car.|It rusts from the inside, out of sight. Check with a borescope or by tapping.
tower|Takes the load from the front spring and shock and passes it into the body.|Look for cracks around the welds and the upper arm mounts. The build sheet says to mount the "shock towers 1 inch lower" without saying where to drill. The well-known modification moves the upper control arm holes in the tower down about 1 inch, so confirm that is what the owner means. Drilling cannot be undone.
apron|Joins the firewall to the nose and keeps road spray out of the engine bay.|The area under the battery is the first to suffer from acid.
railF|Runs back along both sides of the engine and under the floor. The engine, suspension and steering box all bolt to it.|If it is bent or has been welded, measure the body before any other work.
railR|Carries the rear shocks and leaf springs, and arches over the axle.|Look closely around the front and rear spring mounts.
mirrorX|The round mirror on the driver side.|Check the base gasket.
wiper|Linkage under the dash drives both wipers.|Check the linkage bushings before buying blades.
fenderbadge|The running horse over tri-color bars, and the car name.|K-code cars also carry a 289 High Performance badge. The model leaves out the fine lettering.
roof|The Fastback roof slopes all the way to the decklid and is welded to the quarter panels.|Water sits in the drip rail seams and below the rear window.
backlight|A large, sloping, fixed window. It does not lift with the decklid.|A leaking lower seal rusts the trunk floor.
drip|Covers the rain channel along the roof edge.|Rust often hides underneath.
windshield|Laminated glass held by a rubber seal and clips.|An aged seal leaks onto the dash and front floor.
wstrim|The bright strip over the edge of the windshield seal.|It bends easily. Use the proper removal hook.
apillar|Joins the cowl to the roof and carries the door hinges.|If the door drops when it closes, check the hinge bushings before the pillar.
hood|Hinged at the rear, opening from the nose.|Check the hinge springs and make sure the latch really holds.
cowl|A double-layer box ahead of the windshield. It brings in fresh air and drains rain.|A classic rust spot on these cars. Pour in water and look for leaks at the passenger's feet.
decklid|Short on the Fastback, because the glass stays fixed.|Does not interchange with the hardtop.
nose|The panel around the grille and headlamps. The model joins the headlamp buckets and fender extensions into one piece.|The fender extensions are castings and often blister.
valF|The panel below the front bumper.|The first thing bent by curbs and stones.
grille|Honeycomb mesh, a surround and the running horse. Air reaches the radiator through here.|Chrome trim. Try cleaning light surface rust before deciding to re-plate.
bumperF|Chromed steel, bracketed to the front rails.|The build sheet notes light surface rust on chrome.
radsupport|The cross frame at the front that holds the radiator, headlamps and front of the fenders.|Check the battery side first.
tailpanel|Holds the tail lamps and the central fuel cap.|The seal around the fuel cap matters, because it keeps fumes out of the cabin.
valR|The panel below the rear bumper.|Often sooty and corroded near the tailpipes.
bumperR|Chromed steel that wraps around both corners.|Clean first, then judge the light surface rust.
gascap|In the center of the tail, with the filler leading straight into the tank.|The cap must vent. Otherwise the tank pulls a vacuum and starves the engine.
floor|The main lower surface of the unibody. The raised center is the transmission tunnel.|Lift the carpet and check the front footwells and seat mounts.
firewall|Separates the engine bay from the cabin. The master cylinder, clutch rod and steering column pass through it.|Repair any cracks around the pedal support first.
trunkfloor|Joins the rear rails. The fuel tank drops in from above and its top forms part of the trunk floor.|Water collects in the spare tire area and around the tank flange.
xmember|Ties the left and right rails together and supports the engine and transmission.|Check the bolts and welds.
brace|Ties the shock towers back to the firewall so the nose twists less.|References say US-market cars had two separate braces, while the one-piece brace went on export cars and Shelbys. Check which one is fitted.
dash|A steel panel with a padded top. The heater box, wiring and gauges sit behind it.|Cracked pads are common. On the Survivor route, keep the original.
gauges|A horizontal speedometer with fuel and temperature gauges beside it. Oil pressure and charging use warning lamps.|This is the standard cluster. The GT group and the Interior Decor option used a five-dial cluster, and the Rally-Pac tach and clock was an extra. Check against photos of this car.
glovebox|The storage box on the passenger side.|Original papers or the warranty plate may still be inside.
radio|An optional AM radio.|Make sure a speaker is connected before powering it. Running with no load can burn out the output stage.
carpet|Molded carpet over the floor and tunnel.|Lifting it is the quickest first rust check.
seatR|The Fastback rear seatback folds forward to make a flat load floor.|Check the hinges and latch.
headliner|Fabric held up by curved steel bows.|A full replacement means removing the front and rear glass.
rearview|Mounted above the windshield.|Check that the bracket is tight.
spare|Kept in the trunk. The build sheet mentions five original wheels.|It may be an original tire, useful for checking the specification. Do not drive on it.
weather|Keeps out rain, wind and noise.|The build sheet lists the door and window rubber as aged. How much to replace is a phase three decision.
block|A cast-iron V8 with two banks of four at 90 degrees. A 4.00-inch bore and 2.87-inch stroke give 289 cubic inches.|Look at the bores with a borescope, then turn the crank slowly by hand. Casting numbers and date codes help show whether the engine is original.
headgasket|Sits between block and head, sealing combustion pressure, coolant and oil at once.|On the first start after long storage, watch for white smoke, bubbles in the radiator or milky oil.
head|Forms the top of the combustion chamber and holds the ports, water passages and valves.|Let compression and leak-down tests decide whether it comes off.
valvecover|Covers the rocker arms and keeps oil in. The oil filler is here too.|Removing both covers shows the rockers and springs. It is a cheap way to look inside.
piston|Takes the combustion pressure and pushes the connecting rod. The 289 HI-PO uses flat-top pistons, and Ford advertised 10.5:1 compression.|High compression needs high-octane fuel, and Ford's spec sheet calls for premium. The phase one plan uses 104 octane.
rings|The top two seal combustion gas. The third scrapes extra oil off the wall.|They can stick after long storage. Soak with penetrating oil, then turn the engine by hand.
rod|Turns the piston's straight motion into crankshaft rotation. The HI-PO uses larger rod bolts.|In a rebuild, measure the roundness of the big end and check the bolts.
rodbearing|A thin layer of soft metal. An oil film keeps the rod and crankshaft apart in normal running.|Start the engine without oil pressure and this is damaged first.
crank|Four crankpins at 90 degrees, each carrying one rod from each bank. Counterweights offset the moving mass.|The HI-PO has an extra counterweight at the front that must not be left out in a rebuild. Before starting, turn the front bolt with a long wrench and confirm two smooth turns.
mainbearing|Five bearings hold the crankshaft. The main oil gallery feeds them first.|Low oil pressure is often linked to clearance here.
maincap|Clamps the crankshaft to the block from below. HI-PO caps are generally described as stronger.|Each cap must go back in its original place and direction.
balancer|An outer ring on rubber absorbs twisting vibration in the crank. It also carries the timing marks. The HI-PO version is thicker.|Aged rubber lets the ring slip, and then the timing marks lie.
crankpulley|Drives the water pump, fan and alternator through a V-belt.|Check that it runs true.
crankgear|Has half the teeth of the cam sprocket, so the camshaft turns at half speed.|A slack chain makes the timing wander.
camshaft|Sixteen lobes, one per valve. One turn covers exactly one four-stroke cycle.|Ford's spec sheet gives 282° duration, 54° overlap and 0.457-inch valve lift. The first run needs good oil and proper oil pressure.
camgear|Twice the diameter of the crank sprocket, so it turns at half speed.|Ford's spec sheet lists cast iron. If someone later fitted a nylon-faced gear, it can crack with age and drop pieces into the oil pan, so check when it is open.
fuelcam|Fixed to the front of the camshaft. It pushes the fuel pump arm once per turn.|When replacing the pump, confirm the arm rides on the eccentric.
timingchain|Keeps the pistons and valves in a fixed relationship.|Rock the crank back and forth and note how many degrees pass before the rotor follows. That shows the slack.
timingcover|Encloses the chain and carries the water pump and fuel pump.|Front seal leaks are common.
valveI|Opens to let the mixture into the cylinder. It is larger than the exhaust valve.|It can rust and stick in its guide after long storage.
valveE|Lets the burned gas out. It runs far hotter than the intake valve.|Valve seat wear on unleaded fuel is a common question for old engines. Ask the engine builder.
retainer|Two tapered keepers lock the spring retainer to the valve stem.|Use a spring compressor and watch for flying parts.
vspring|Pulls the valve shut. HI-PO springs are stiffer because the engine revs higher.|Springs left compressed for years may have weakened. Measure them.
rocker|Works like a seesaw. The pushrod lifts one end and the other opens the valve, multiplying the motion about 1.6 times.|Factory valve lash is 0.020 inch hot and needs regular adjustment. A steady tick is normal.
stud|The pivot for the rocker. The nut height sets the valve lash.|The HI-PO uses screw-in studs, so they do not pull up like the pressed-in ones on other 289s. Check the threads, loose nuts and pivot wear.
lifter|Rides on the cam and turns rotation into up-and-down motion. A solid lifter stays accurate at high rpm, where hydraulic ones can falter.|This is a key difference between the K-code and an ordinary 289. Do not buy hydraulic parts.
pushrod|Carries the lifter's motion up to the rocker arm.|Roll it on a sheet of glass to see whether it is bent.
oilpan|Stores the oil. The deeper section is the sump.|Holds 5 quarts with the filter. When draining, look for metal, water and sludge.
oilpump|Driven by a hex rod below the distributor. It pushes oil through the whole engine.|With the distributor out, a drill can spin the pump and build oil pressure before the first start. Normal pressure is 50–60 psi at 2,000 rpm.
oilpickup|Draws oil from the bottom of the sump and screens out large debris.|A clogged screen causes low oil pressure.
oilfilter|Oil passes through it after the pump and before the main gallery.|Phase one includes an oil and filter change. A Motorcraft FL-1A is in the price list.
dipstick|Shows the oil level in the sump.|The tube comes out of the timing cover at the front, on the passenger side. Check color and level before starting.
intake|Splits the mixture from the carburetor among eight ports. Coolant also passes through the front.|Check for vacuum leaks. A rough idle is often the gasket.
carb|Air speeds up through the venturis, pressure falls, and fuel is drawn out as a mist. Light throttle uses two barrels and the other two join in later.|The plan is to remove and rebuild it. Ford's spec sheet gives the HI-PO four equal 1.562-inch bores. It is usually rated about 600 cfm; the 480 figure belongs to a smaller version. Order parts by the tag.
throttleplate|What the gas pedal really controls. The wider it opens, the more air goes in.|A worn shaft bore leaks vacuum.
throttlelink|Carries pedal movement to the carburetor.|Confirm it returns fully when released. This is a safety item.
airfilter|Keeps dust out. The HI-PO uses an open element that draws air from all sides.|Replace it.
aircleaner|A round chrome lid, and a visual signature of the HI-PO engine bay.|The original is worth keeping.
choke|Restricts air on a cold start so the mixture is richer.|Ford's spec sheet lists a manual choke for the HI-PO and an automatic one for the other 289s.
fuelpump|The cam eccentric works an arm and diaphragm that pull fuel from the tail to the engine.|A torn diaphragm can leak fuel into the oil. The plan is to rebuild or replace it.
fuelline|Steel tube that carries fuel from the pump to the carburetor.|Replace every rubber section with ethanol-resistant hose. The factory filters are on the pump and in the tank, so a filter in this line was probably added later.
exhmanifold|A HI-PO-only iron casting. It flows better than the standard 289 part and looks closer to a header.|The originals are valuable. Soak the bolts first, because one broken off in the head is hard to fix.
distributor|Driven by the camshaft at half crank speed. It decides which cylinder fires, and when.|Ford's spec sheet lists centrifugal advance only, with no vacuum advance. Factory timing is 12° before top dead center.
distshaft|Eight lobes on the shaft open the points. The lower end also drives the oil pump.|Check the bushings for play, because it makes the timing drift.
rotor|Spins to hand the high voltage to each cylinder's terminal in turn.|Replacement is listed in phase one.
points|A mechanical switch. When it opens, coil current stops and high voltage is induced. Two sets give the coil more time to charge.|Factory gap is 0.018–0.022 inch and dwell is 32–35°. The faces oxidize in storage, so look here first if it will not start.
condenser|Absorbs the arc as the points open, protecting them and helping the field collapse quickly.|Cheap, but the engine will not start without it. Keep a spare.
distcap|High voltage enters at the center and leaves through eight terminals.|Cracks and moisture let the spark stray.
plugwire|Firing order 1-5-4-2-6-3-7-8. Cylinders 1–4 are on the passenger side and 5–8 on the driver side.|Label each wire before removal. The wrong order causes backfires. The factory HI-PO wires have a steel core; other engines used resistance wire.
plug|High voltage jumps the gap and lights the mixture.|The factory plug is the Autolite BF-32, gapped at 0.032–0.036 inch. The build sheet suggests saving the old plugs for a "dirty start". Their color shows how each cylinder was burning.
coil|Turns 12 volts into tens of thousands of volts.|Mind the ballast resistor wire. A straight 12-volt feed burns the points.
waterpump|Pushes cooler water from the bottom of the radiator into the block.|The shaft seal often leaks after long storage. Drips from the small hole below mean it is time to replace it.
impeller|Shares a shaft with the fan and moves coolant by centrifugal force.|Check the blades for corrosion.
fanpulley|Driven by the belt from the crank pulley.|Check the V-groove for wear.
fan|Pulls air through the radiator at low speed and in traffic. The HI-PO uses a fixed fan with four unevenly spaced blades.|Phase two aims for no overheating in stop-and-go traffic. Look at the fan, shroud and radiator together.
fanbelt|Drives the water pump, fan and alternator together.|If it breaks, cooling and charging both stop.
thermostat|Stays closed when cold so the engine warms up faster, then opens to the radiator at working temperature.|Cheap. Replace it when flushing the cooling system.
thermohousing|Connects to the upper hose.|A corroded face will leak.
alternator|Supplies power and recharges the battery while the engine runs. Cars built before August 1964 used a generator.|Whether the car shows GEN or ALT is a useful clue to when it was built.
altpulley|Turns faster than the crank so there is power even at idle.|Listen for bearing noise.
starter|Uses heavy current to spin the flywheel until the engine runs by itself.|Turn the engine by hand first to be sure it is free, then use the starter.
bendix|Pushes out to mesh with the flywheel ring gear, then pulls back once the engine starts.|Spinning without cranking, or grinding, usually points here.
enginemount|A rubber sandwich that holds the engine and absorbs vibration.|If the rubber has split, the engine lifts under hard throttle.
pcv|Clears blow-by gas from the crankcase. The model shows the hose that sends it back to the intake.|Ford's spec sheet lists venting to the open air as standard and the recirculating system as optional. See which one this car has, and check any hose for leaks.
flywheel|Bolted to the end of the crank. It stores energy to smooth the engine and is one of the clutch friction faces.|The starter uses the outer ring gear. Look for missing teeth.
pressureplate|Its springs clamp the clutch disc against the flywheel with 1,611 pounds on the HI-PO, against 1,269 on other V8s.|The owner mentioned a 90-pound clutch when describing a high-power build. This car's pedal effort has not been measured. Heavy pedals come mainly from these springs and the linkage.
fingers|Pushed by the release bearing, they lever the pressure plate away.|All three must sit at the same height, or the car shudders when pulling away.
clutchdisc|Sits between flywheel and pressure plate, splined to the transmission input shaft. Small springs soften the engagement.|It can rust to the flywheel in storage, and then the clutch will not release.
releasebearing|Moves forward when you press the pedal and pushes the spinning fingers.|A squeal with the pedal down is usually this.
clutchfork|Turns the outside linkage motion into forward movement of the bearing.|A torn boot lets in water and dust.
bellhousing|Joins engine and transmission around the flywheel and clutch.|Early 289s used five bolts and most after August 1964 use six. Fastback production began at about that time, so the model shows six. Still, count them before ordering parts.
zbar|A purely mechanical link between engine and body that carries pedal force to the fork.|Worn bushings make the pedal feel vague.
clutchpedal|Pressing it disconnects the engine from the transmission.|Check the pedal support and return spring.
inputshaft|Turned by the clutch disc. It always meshes with the cluster gear below and can lock directly for 4th gear.|A worn front bearing changes its noise as you work the clutch.
cluster|A one-piece set of gears that feeds each gear above it. It turns whenever the clutch is engaged.|Chipped teeth show up as metal in the drained oil.
gear1|Spins freely on the main shaft until the synchronizer locks it. 2.32:1 in the close-ratio box.|Ford's spec sheet lists the close-ratio box as standard with the HI-PO. It may have been swapped since, so check the tag and the 2nd-gear tooth count.
gear2|1.69:1 in the close-ratio box. 28 teeth means close ratio and 31 means wide.|Use the tag if the case stays closed.
gear3|1.29:1 in the close-ratio box.|A worn synchro ring grinds on downshifts.
gearR|Rides on the idler and slides forward into teeth around the 1st–2nd synchronizer sleeve. One extra gear in the path reverses the direction.|Reverse has no synchronizer. Stop fully before selecting it.
idlerR|Always meshed with the cluster, and it carries the sliding reverse gear. Its job is to reverse rotation.|Years of forced shifts round off the tooth ends.
mainshaft|Sends power to the driveshaft. Its speed is engine speed divided by the gear ratio.|The early 25-spline output shaft had problems and was changed to 28. Count before buying a yoke.
synchro|A cone brings the gear to the shaft's speed by friction, then a sleeve locks them. All four forward gears have one.|If shifts grind, check that the clutch releases fully before blaming the synchros.
shiftfork|Fits in the sleeve groove and slides it back and forth.|Wear lets the car jump out of gear.
transcase|The access cover is on top, which is where the name Toploader comes from.|The tag and casting numbers help show whether it is original. A fluid change is on the build sheet.
tailhousing|Supports the rear of the main shaft and the driveshaft yoke. The shifter mounts here too.|Rear seal leaks are common.
shifter|An H-pattern. Side to side picks the rail and forward or back picks the gear.|Excess play is usually worn bushings.
shiftboot|Seals the floor opening against noise and heat.|Replace it if the rubber is hard or split.
shiftrods|Three rods run from the shifter to levers on the side of the case.|Use an alignment pin to set neutral if it binds.
transmount|Supports the tail of the transmission.|Oil soaks in and softens the rubber.
speedocable|Runs from the transmission main shaft to the speedometer and odometer.|A reading under 40,000 miles needs support from wear and paperwork.
driveshaft|Carries power to the rear axle. The front yoke slides so its length can change as the axle moves.|Check for bends, dents and missing balance weights.
ujointF|A cross-shaped joint that carries power through an angle.|Replace it if there is any play.
ujointR|Its angle changes constantly as the axle moves over bumps.|A clunk when pulling away is often this.
axlehousing|A solid rear axle, so the left and right wheels move together.|Leaking bearings or seals can soak the brake shoes.
thirdmember|The whole differential unit comes out from the front, so gears can be set up on a bench.|Good news for repairs. Remove the unit and send it out.
pinion|Turned by the driveshaft, and it turns the ring gear. It sits below the axle centerline.|Bad gear oil damages this first.
ringgear|Turns the drive 90 degrees and slows it down. 3.50 means 3.5 driveshaft turns for one wheel turn.|The build sheet says 8.75 inches, which matches the HI-PO column in Ford's spec sheet. The "9-inch" name people use for K-code axles refers to the axle family. The standard HI-PO ratio was 3.89, with 3.50 and 4.11 optional.
diffcase|Turns with the ring gear and carries the cross pin and spider gears. A limited-slip or locker unit also lives here.|The build sheet says the locker is broken. The limited-slip line in Ford's spec sheet is blank, and members of a HiPo forum say 1965 HiPo cars had no such option, so it may be a later addition. Check the axle code on the door plate (3.50 is 5 for open, E for limited-slip), then the axle tag.
spiderpin|Carries the two spider gears around with the case.|Wear causes a knock when pulling away.
spider|Going straight, these orbit without spinning. In a turn they spin, letting the outer wheel turn faster.|With an open differential, one slipping wheel leaves the other with no drive.
sidegear|One for each axle shaft, driven by the spider gears.|Worn splines cause play.
axleshaft|Takes power from the differential to the wheel. K-code axles generally have 28 splines.|Check the splines for twisting.
leafspring|Four steel leaves per side, 53 inches long. They spring the car, locate the axle and resist drive torque.|Uneven ride height suggests fatigue or a broken leaf.
ubolt|Clamp the axle to the leaf springs.|Fit new ones after removal and tighten to specification.
shackle|A spring gets longer as it flattens. The shackle swings to take up the change.|Aged bushings make the tail wander.
shockR|Oil resistance damps the bouncing of the spring.|The build sheet replaces all four shocks. Koni units are still undecided.
lca|Bolted to the crossmember inside and the spindle outside. It locates the bottom of the wheel.|Check the ball joint and bushing together.
uca|On these Mustangs the spring sits on the upper arm, not the lower.|Dry bushings make the squeak old Mustangs are known for.
strutrod|Runs diagonally from the lower arm to the nose and stops the wheel moving fore and aft.|A failed front bushing makes the car pull under braking.
coilspring|Holds up the nose, with its top in the shock tower.|Removal can be deadly. Always use the correct spring compressor.
shockF|Runs down from the top of the shock tower through the spring to the upper arm.|It comes out from the engine bay, so it is a simple job.
balljoint|Lets the wheel move up and down and also steer.|Lift the wheel and rock it top to bottom. Replace the joint if it has play.
swaybar|When one side compresses in a turn, it twists and pulls the other side down, reducing lean.|The HI-PO bar is 0.84 inch thick. Ford's spec sheet lists no rear bar, so if this car has the rear one mentioned in the build sheet, it was added later.
swaylink|Connects the bar to the lower control arm.|Worn rubber clunks. Cheap and easy to replace.
spindle|The axis for the wheel, and the mount for the steering linkage and brake caliper.|V8 and six-cylinder parts differ.
steeringwheel|A three-spoke wheel. Without power assist, a large diameter saves effort.|Cracks can be repaired. No rush to replace it.
steeringshaft|Runs straight from the wheel to the steering box. Early cars have no energy-absorbing column.|A known risk in a frontal crash. Whether to change it is the owner's decision.
column|Holds the steering shaft and the turn signal lever.|The turn signal canceling part breaks easily.
worm|Many turns of the wheel move the pitman arm only a little, trading turns for force.|Over-tightening makes it bind near center.
steeringbox|A recirculating-ball design, lubricated inside. Factory manual steering takes 4.64 turns from lock to lock.|Check the oil level and mounting bolts before adjusting the lash.
sector|Moved by the ball nut, it turns the pitman arm.|Leaks from the lower seal are common.
pitman|Turns rotation into a side-to-side swing.|Needs a special puller to remove.
idlerarm|Holds up the passenger end of the center link and mirrors the pitman arm.|A common source of loose steering on old Mustangs.
centerlink|Ties the left and right wheels together.|A torn joint boot leads to wear.
tierod|Pushes and pulls the steering arm. The center sleeve adjusts toe.|Always get an alignment afterward.
pads|Two pads squeeze the rotor and turn speed into heat.|Replacement is listed in phase one.
disc|Turns with the wheel. Vents in the middle shed heat. About 11.3 inches across. Drums were standard on all four wheels and front discs were optional.|First confirm this car really has discs. The plan is to have them turned, so measure the thickness against the minimum.
caliper|A fixed Kelsey-Hayes caliper with two pistons on each side of the rotor.|Pistons rust in place in storage. Rebuild them or fit stainless sleeves.
calpiston|Fluid pressure pushes it against the pad. The seal pulls it back when you release.|Rust pits on the surface will leak.
hubF|Carries the rotor and wheel. V8 cars have five lugs.|Check the stud threads.
wheelbearing|Two tapered roller bearings, inner and outer.|Grease dries out in storage. Remove, clean and repack.
brakehose|Joins the fixed line on the body to the moving wheels. There is one at each front wheel and one at the rear axle.|A hose can look fine and be swollen shut inside. Replace them all.
drum|Turns with the wheel while the shoes press outward from inside.|Factory diameter is 10 inches. The plan is to have them turned. Measure against the maximum diameter first.
backplate|Holds the wheel cylinder, shoes and springs.|Grooves worn where the shoes rest make them stick.
shoes|Pushed out by the wheel cylinder against the drum.|Replacement is on the build sheet.
wheelcyl|Turns fluid pressure into a push in both directions.|Always check for leaks after storage. A rebuild is on the build sheet.
drumsprings|Pull the shoes back after braking. A star wheel sets the gap.|A full kit is cheap. Take a photo before removal.
brakepedal|A lever that multiplies foot force on the master cylinder.|If it slowly sinks, the master cylinder is leaking inside.
mastercyl|Turns pedal force into fluid pressure. The 1965 design has a single circuit, so one leak can take out all four brakes.|The top safety priority on this car. A rebuild is on the build sheet. Ask the mechanic about a dual-circuit conversion, which can be reversed.
mcpiston|Pushed by the pedal rod to compress the brake fluid.|Aged cups leak internally.
brakeline|Carries pressure to all four wheels.|Rust inside is invisible. The build sheet only says to blow them out with air, so ask the mechanic whether to replace them.
parkbrake|A T-handle under the dash, left of the steering column. Cables pull the rear shoes, separate from the hydraulics.|Cables often rust solid in their sleeves.
gaspedal|Opens the carburetor throttle through a linkage.|Make sure the carpet cannot trap the pedal.
tire|Four palm-sized patches set the limits of acceleration, braking and cornering.|The factory HI-PO size is 6.95-14. The build sheet gives inconsistent sizes, so check before ordering. Replace old tires whatever the tread looks like.
rim|The model shows a generic five-spoke steel wheel. The style on the car has not been confirmed.|The factory size is 14 x 5 inches. The build sheet says all five original wheels are there, to be cleaned up.
lugnut|Five nuts with tapered seats that center the wheel.|Re-torque after about 50 miles.
radiator|Hot water flows through flat tubes and fins pass the heat to the air.|The plan is to go from three cores to four. Keep the original, in line with the Survivor route.
radcap|Holds pressure so the water boils at a higher temperature.|Never open it hot.
hoseU|Carries hot water from the engine to the top of the radiator.|Replace all hoses, clamps included.
hoseL|Returns cooled water to the pump. A spring inside stops it collapsing.|Make sure the new hose has the support spring.
heaterbox|A small radiator and a blower that warm the cabin with engine heat.|A leaking core soaks the passenger carpet.
heaterhose|Runs from the engine to the firewall.|Replacement is on the build sheet.
fueltank|Holds about 16 gallons. Its upper flange bolts directly to the trunk floor.|Old gasoline turns to varnish. The plan is to remove it, inspect it and replace it if needed.
sender|A float changes a resistance, and the gauge follows. The fuel pickup is here too.|A clogged screen starves the engine at speed.
fillerneck|Runs from the center of the tail down into the tank.|An aged rubber joint smells of fuel.
fuelfeed|Runs under the car from the tank to the engine bay.|The plan is to blow it out and replace every rubber section.
headpipe|Bolts below the manifold.|Check the flange and gasket for leaks.
hpipe|Links left and right to even out pressure pulses and soften the sound.|A cracked weld will leak.
muffler|Chambers and reflections cancel sound waves. The model simplifies this to one per side.|The factory K-code exhaust changed with build date. Early cars had two resonators and one crosswise muffler, and later ones differed. Check the date on the door plate before ordering.
tailpipe|Passes over the rear axle to the tail.|Watch the clearance to the tank and brake lines.
hanger|A rubber strap that lets the exhaust move with the engine.|When one breaks, the pipe knocks on the floor.
battery|Supplies the heavy starting current. 12 volts, negative ground.|Leave it disconnected for now. Check the wiring for shorts, then test through a fuse.
solenoid|The key switches a small current and this switches the large one. Ford mounted it on the inner apron.|If it clicks but the starter stays still, test the battery and contacts first.
regulatorV|Controls charging output and prevents overcharging.|It mounts on the radiator support on the driver side. Confirm the ground when replacing it.
cables|Thick cables that carry starting current.|Clean the ends to bright metal. The ground matters just as much.
harness|Three sections: front, dash and rear.|Do not pull on brittle insulation. Replace it section by section.
fusebox|Protects most circuits. The headlamps and wipers use circuit breakers instead of fuses.|Oxidized contacts cause faults that come and go.
ignswitch|Powers the ignition and triggers the starter relay at the end of its travel.|The key may be original. Cut a spare first.
horn|A pair, one high note and one low.|An inspection item. Check the ground.
`.trim().split('\n').map(l => l.split('|'));

// 導覽：id → [標題, 副標, [步驟標題, 說明]…]
const EN_TOURS = {
  four: ['Four strokes and the crankshaft', 'How gasoline becomes rotation', [
    ['Read the four colors', 'Each cylinder goes through intake, compression, power and exhaust, and the crank turns twice per cycle. Blue is intake, purple is compression, orange-red is power and gray is exhaust.'],
    ['Watch cylinder 1: power', 'Cylinder 1 is at the front on the passenger side. The spark lights the mixture, hot gas drives the piston down, and the rod passes that force to the crank. Of the four strokes, only this one makes power.'],
    ['Eight cylinders take turns', 'The firing order is 1-5-4-2-6-3-7-8. One cylinder fires every 90 degrees of crank rotation, which is why a V8 sounds so even.'],
    ['Crankshaft and counterweights', 'Four crankpins sit 90 degrees apart, each with one rod from each bank. The heavy wedges beside them offset the back-and-forth mass of the pistons.']]],
  valve: ['Valvetrain', 'The solid lifters of the HI-PO', [
    ['From crank to cam', 'The timing chain drives the camshaft. The cam sprocket is twice the size of the crank sprocket, so two crank turns make one cam turn, exactly one four-stroke cycle.'],
    ['The lobe lifts the lifter', 'As the tip of the lobe comes under the lifter, it pushes the lifter and pushrod up. The K-code uses solid lifters with no hydraulic cushion. They stay accurate at high rpm but need manual adjustment.'],
    ['The rocker opens the valve', 'The pushrod lifts the inner end of the rocker, and the outer end presses the valve open. Once the lobe passes, the spring closes it.']]],
  fuelair: ['Fuel, air and exhaust', 'From the tank to the tailpipe', [
    ['Fuel moves forward', 'The tank is in the tail and the mechanical pump is at the left front of the engine. Each camshaft turn gives the pump one push, drawing fuel the length of the car.'],
    ['The carburetor mixes', 'Air enters all around the filter and flows down four venturis, pulling out fuel as a mist. Pressing the gas pedal opens the throttle plates at the bottom.'],
    ['Exhaust heads back', 'Each manifold collects four cylinders. The H-pipe evens out the pulses, then the gas passes the mufflers and goes over the axle to the tail.']]],
  spark: ['Ignition system', 'How dual points control the spark', [
    ['Low voltage reaches the coil', 'With the key on and the points closed, battery current passes through a resistance wire into the coil and builds a magnetic field.'],
    ['The moment the points open', 'A lobe on the distributor shaft opens the points. The current stops, the field collapses and tens of thousands of volts appear. Dual points give the coil enough charging time at high rpm.'],
    ['The rotor picks the cylinder', 'The rotor turns at half crank speed and sends the spark out in the order 1-5-4-2-6-3-7-8. Watch the wires light up in step with combustion.']]],
  oil: ['Lubrication', 'The system to protect before the first start', [
    ['Draw, pressurize, filter', 'The pump is driven by the distributor shaft. It draws oil from the pan and sends it through the filter into the main gallery.'],
    ['An oil film carries the crank', 'Oil reaches the main and cam bearings first, then flows through drillings in the crank to the rod bearings. The film keeps the metal apart.'],
    ['Up to the rockers and back', 'Some oil goes through the lifters and hollow pushrods to the rockers, then drains back down. This car has been parked for years, so build oil pressure by driving the pump externally before the first start.']]],
  cool: ['Cooling circuit', 'What keeps it cool in traffic', [
    ['Cool water enters the engine', 'The pump draws from the bottom of the radiator and feeds both banks. Blue is cooler water and red has picked up heat.'],
    ['The thermostat decides', 'When cold it stays closed and water circulates only inside the engine. At working temperature it opens and hot water returns through the upper hose.'],
    ['At low speed, the fan', 'On the move there is natural airflow. In traffic there is only the fan. To meet the phase two goal of no overheating in stop-and-go traffic, check the radiator, fan, thermostat and ignition timing together.']]],
  clutch: ['Clutch', 'Why there is a third pedal', [
    ['Pedal up: engaged', 'The pressure plate springs clamp the disc to the flywheel. All three turn together and power enters the transmission.'],
    ['Pedal down: released', 'The pedal works through the Z-bar and fork to push the release bearing against the fingers, and the plate lets go. The disc stops while the flywheel keeps turning. Now you can shift.']]],
  trans: ['Toploader four-speed', 'Pick a gear and follow the power', [
    ['The gears are always meshed', 'The forward gears never separate. Out of gear, they spin freely on the main shaft. Shifting does not push gears together. A synchronizer locks one of them to the shaft.'],
    ['1st: slow but strong', 'The input shaft turns the cluster, and its small gear drives the large 1st gear. The input turns 2.32 times for one output turn, so torque also grows about 2.32 times.'],
    ['4th: straight through', 'The synchronizer slides forward and locks the input shaft to the main shaft, 1:1. The cluster still turns but carries no power.'],
    ['Reverse: one extra gear', 'The idler always turns with the cluster. For reverse, the sliding gear on it moves forward into teeth around the 1st–2nd sleeve and turns the main shaft backward. Reverse has no synchronizer, so stop before selecting it.']]],
  diff: ['Rear axle and differential', 'Where this car has a known fault', [
    ['Turn 90 degrees, then slow down', 'The pinion drives the ring gear. At 3.50, the driveshaft turns 3.5 times for each wheel turn.'],
    ['Straight ahead: spiders do not spin', 'Both wheels turn at the same speed. The spider gears orbit with the case like a fixed wedge pushing both axle shafts.'],
    ['Turning: different wheel speeds', 'The outer wheel travels farther. The spider gears begin to spin and give the extra speed to the outside.'],
    ['One wheel slips: why lockers exist', 'With an open differential, the slipping wheel spins and the car stays put. A locker or limited-slip prevents that. The build sheet says this one is broken. A worn clutch-type limited-slip usually ends up acting like this. A broken mechanical locker may hop in turns.']]],
  steer: ['Steering', 'Trading turns for force', [
    ['From the wheel to the box', 'The steering wheel turns the worm directly. The worm and ball nut change many turns into a small swing of the pitman arm.'],
    ['The linkage moves both wheels', 'The pitman arm moves the center link sideways while the idler arm supports the other end, and the tie rods turn the spindles. Play in any joint shows up at the steering wheel.']]],
  susp: ['Suspension', 'How bumps are absorbed', [
    ['Front: two arms', 'Upper and lower arms guide the wheel along an arc. On these Mustangs the spring sits above the upper arm and loads the shock tower directly, so the tower structure matters.'],
    ['Sway bar', 'It does almost nothing when both wheels rise together. It twists only when one side is higher, and that reduces lean.'],
    ['Rear: leaf springs', 'The whole axle hangs on two leaf springs. As a spring flattens it gets longer, and the rear shackle swings to follow.']]],
  brake: ['Brakes', 'A single circuit is the biggest risk', [
    ['Foot force becomes pressure', 'The pedal pushes the master cylinder piston. Brake fluid barely compresses, so pressure reaches all four wheels at once.'],
    ['Front: discs (optional)', 'Drums were standard. The model shows the optional front discs because the build sheet mentions them. A fixed caliper with two pistons per side squeezes the rotor between two pads.'],
    ['Rear: drums', 'The wheel cylinder pushes both shoes out against the spinning drum. Springs pull them back.'],
    ['Why the master cylinder comes first', 'This is a single-circuit system. A leak in any line, hose or cylinder can take pressure from all four wheels. Before the car moves again, brakes should come ahead of the engine.']]],
  start: ['Starting and charging', 'What happens when you turn the key', [
    ['A small current controls a large one', 'The key sends a small current to the relay on the inner apron. The relay connects the battery to the starter.'],
    ['The small gear meets the flywheel', 'The starter gear pushes out and turns the ring gear until the engine runs by itself.'],
    ['Then the alternator takes over', 'The belt drives the alternator, which powers the car and recharges the battery. The regulator controls the voltage.']]]
};

const EN_STATUS = [
  ['Known problems', [
    ['Rear axle locker is broken', 'Listed as an 8.75-inch rear end with a 3.50 locker. The 8.75 matches the Ford spec sheet, but that sheet lists no limited-slip. Read the door plate and axle tag first to see whether it is original.'],
    ['Driver-side vent window is broken', 'To be replaced in phase one. The passenger side can serve as a sample.'],
    ['Light surface rust on chrome', 'Clean and assess first, then decide on re-plating.'],
    ['Rubber parts have aged', 'The owner says rubber parts and gaskets need replacing. The build sheets name the coolant, fuel and brake hoses and the door and window seals.']]],
  ['Not checked yet, and could change the plan', [
    ['Does the engine turn?', 'It was not frozen in 2005. Its condition today is unknown. Turn it by hand first, not with the starter.'],
    ['Rust in the body structure', 'The owner says the car was stored indoors and has no rust. It has not been inspected on a lift. These parts decide whether the shell is sound.'],
    ['Are the engine and transmission original?', 'Read the casting numbers, date codes and tags, and compare them with the VIN.']]],
  ['Parts involved in phase one', [
    ['Engine and ignition', 'Change oil and filter and renew the ignition parts. Save the old plugs for the first start.'],
    ['Fuel', 'Remove and inspect the tank, blow out the lines, and rebuild the pump and carburetor.'],
    ['Cooling and heating', 'Renew the radiator and hoses, and flush the block.'],
    ['Brakes', 'Master cylinder, wheel cylinders, hoses, pads and shoes.'],
    ['Suspension and drivetrain fluids', 'Shocks, sway bar and rubber parts, plus transmission and differential fluid.'],
    ['Doors and wheels', 'Clean and lubricate the door mechanisms, clean up the original wheels and fit new tires.']]]
];

for (const [id, what, look] of EN_RAW) Object.assign(CAT[id], { whatE: what, lookE: look });
for (const t of TOURS) { const [en, sub, steps] = EN_TOURS[t.id]; Object.assign(t, { en, subE: sub, stepsE: steps }); }
