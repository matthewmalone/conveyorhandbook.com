/* chapters.js – shared chapter and calculator list, chapter icons: sidebar menus, contents list, search */
(function () {
    /* Titles are plain text (inserted with textContent), so write "&", not "&amp;".
       Write titles without numbers: the sidebar menu adds "N. " from each chapter's position.
       The third field is the one-line description shown under the title on the contents page.
       The fourth field names the chapter's icon in the icons list below. */
    var chapters = [
        ['01-introduction.html', 'Introduction', 'Scope, design principle, independence, disclaimer, privacy policy, abbreviations, regional terminology, and conveyor terms in Spanish, Portuguese, French, German and Chinese.', 'book'],
        ['02-conveyor-belts-and-grades.html', 'Conveyor Belts and Grades', 'Fabric, solid woven and steel cord carcass selection, CEMA and ISO/DIN ratings, cover grades for heat, oil and fire resistance, cover thickness, troughability and belt tolerances.', 'layers'],
        ['03-belt-capacities-and-material-properties.html', 'Belt Capacities and Material Properties', 'Bulk density, angle of repose and surcharge angle, lump size, belt speeds, edge clearance, troughing angle, volumetric and mass capacity, and design versus nominal capacity.', 'trough'],
        ['04-belt-power-and-tensions.html', 'Belt Power and Tensions', 'Conveyor resistances, effective tension and drive power, belt slip, wrap angle and the Euler-Eytelwein equation, and drive and take-up configurations.', 'bolt'],
        ['05-belt-manufacturing.html', 'Belt Manufacturing', 'Rubber compounding and adhesion, multi-ply fabric, straight-warp and aramid, solid woven PVC, steel cord and TPU belt construction, edge finishing and factory acceptance testing.', 'factory'],
        ['06-belt-mass-roll-sizes-and-storage.html', 'Belt Mass, Roll Sizes and Storage', 'Belt mass and thickness, roll dimensions, lifting and handling, storage conditions, inspection of stored belts and pre-installation acceptance checks.', 'roll'],
        ['07-belt-splicing.html', 'Belt Splicing', 'Hot and cold vulcanised stepped splices, finger splices for solid woven belts, steel cord splices, high integrity splicing (HIS), splice faults, inspection and repair methods.', 'splice'],
        ['08-belt-and-conveyor-monitoring.html', 'Belt and Conveyor Monitoring', 'Pull-wire and drift switches, speed and slip detection, tramp metal, belt scales, rip detection, cover wear and steel cord scanning, thermal monitoring, MCSA, IIoT and digital twins.', 'pulse'],
        ['09-conveyor-commissioning-tracking-and-maintenance.html', 'Conveyor Commissioning, Tracking and Maintenance', 'Alignment surveys, belt stringing, drive alignment, electrical and VFD checks, brake tests, LOTO, guarding, belt tracking and idler skewing, test-run acceptance criteria and run-in.', 'checklist'],
        ['10-tensioning-and-take-up-systems.html', 'Tensioning and Take-Up Systems', 'Elastic and permanent belt elongation, gravity, winch, hydraulic and screw take-ups, take-up selection, and minimum loop take-up travel for single-pulley and multilayer systems.', 'takeup'],
        ['11-transfer-points-belt-cleaning-and-skirting.html', 'Transfer Points, Belt Cleaning, and Skirting', 'Material trajectory and chute design, lobster-back chutes, DEM simulation, wear liners, skirtboards and seals, belt cleaners, dust suppression and extraction, and wind guards.', 'transfer'],
        ['12-intermediate-conveyor-drives-and-trippers.html', 'Intermediate Conveyor Drives and Trippers', 'Tension distribution, intermediate drive placement, braking trippers, tension wave propagation, master-follower VFD control, torque sharing and drive trip scenarios.', 'tripper'],
        ['13-feeder-hopper-and-bin-design.html', 'Feeder, Hopper and Bin Design', 'Apron, belt and chain feeders, mass versus funnel flow, wall friction and hopper wall angles, liners, dead beds, impact protection, flow aids and feeder belt selection.', 'hopper'],
        ['14-horizontal-and-vertical-curves-and-transitions.html', 'Horizontal and Vertical Curves and Transitions', 'Convex and concave vertical curves, minimum radius formulas, horizontal curves and superelevation (banking), half and full trough transitions and transition idler placement.', 'curve'],
        ['15-fire-detection-and-suppression-systems.html', 'Fire Detection and Suppression Systems', 'Fire prevention, CO, smoke and linear heat detection, deluge and water curtains, gas and foam suppression, control system integration, evacuation, testing and applicable standards.', 'flame'],
        ['16-conveyor-availability-and-reliability.html', 'Conveyor Availability and Reliability', 'Series reliability, failure distributions, downtime cost, life cycle cost, KPIs and OEE, FMEA, reliability-centred maintenance, predictive maintenance, critical spares and redundancy.', 'bathtub'],
        ['17-conveyor-drives-and-gearboxes.html', 'Conveyor Drives and Gearboxes', 'Bevel-helical, parallel shaft and planetary gearboxes, shaft-mounted, base-mounted and swing base drives, torque arms, service and thermal ratings, lubrication and failure analysis.', 'gear'],
        ['18-conveyor-electric-motors.html', 'Conveyor Electric Motors', 'Induction and permanent magnet motors, IE efficiency classes, IP ratings, hazardous areas, thermal and duty cycle factors, bearing currents, protection devices and failure modes.', 'motor'],
        ['19-conveyor-starting-methods-and-control.html', 'Conveyor Starting Methods and Control', 'DOL, soft starters, fluid couplings and VFDs, control networks and latency, S-curve start sequences, pre-tensioning, multi-motor load sharing, tail drives and fault handling.', 'power'],
        ['20-deceleration-braking-and-anti-runback.html', 'Deceleration, Braking, and Anti-Runback', 'Coasting and stopping, brake delay, anti-runback (holdback) sizing, brake thermal capacity, pad and rotor materials, flywheels, regenerative downhill conveyors and stop sequencing.', 'brake'],
        ['21-idler-engineering.html', 'Idler Engineering', 'CEMA and ISO load ratings, bearings and L10 life, seals, shells, balancing, impact idlers, spacing and sag, training idlers, frame alignment, pipe conveyor idlers, QA and failure modes.', 'idler'],
        ['22-pulley-engineering.html', 'Pulley Engineering', 'ISO 3684 minimum diameters, crowning, face width, balancing, rubber and ceramic lagging, lagging shear, shaft sizing and deflection, locking assemblies, shells, welds and bearings.', 'pulley']
    ];

    /* Calculators have their own sidebar menu and follow the chapters on the contents page.
       The second field is the calculator's label (its number comes from it), then the title, the description
       and the icon name, as for chapters. */
    var calculators = [
        ['01-calculator-take-up-travel-and-belt-storage.html', 'Calculator 1', 'Take-Up Travel and Belt Storage', 'Minimum and design take-up travel for single-pulley loop take-ups and belt storage units.', 'takeuptravel'],
        ['02-calculator-transfer-chute-overflow-on-stopping.html', 'Calculator 2', 'Transfer Chute Overflow on Stopping', 'Material discharged into a transfer chute after a stop, chute margin and receiving belt stop delay.', 'overflow'],
        ['03-calculator-belt-capacity.html', 'Calculator 3', 'Belt Capacity', 'Load cross-section and capacity for flat, 2, 3, 4 and 5-roll idlers, width and speed for a target throughput, lump size and off-centre loading.', 'trough'],
        ['04-calculator-belt-roll-size.html', 'Calculator 4', 'Belt Roll Size', 'Circular and racetrack (figure 8) roll sizes, core centre distance and a truck height check.', 'rollsize'],
        ['05-calculator-vertical-curve-radius.html', 'Calculator 5', 'Vertical Curve Radius', 'Concave or convex curve radius in each load case, with a nominal radius check.', 'curve'],
        ['06-calculator-horizontal-curve-radius.html', 'Calculator 6', 'Horizontal Curve Radius', 'Radius the idler banking allows on the carry or return strand, with edge tension and belt drift.', 'hcurve'],
        ['07-calculator-transition-distance.html', 'Calculator 7', 'Transition Distance', 'Strain-based transition length for full or half trough pulleys, with the transition idler layout.', 'transition'],
        ['08-calculator-stockpile-capacity.html', 'Calculator 8', 'Stockpile Capacity', 'Capacity of six pile shapes, pile size for a target, live and dead capacity over the reclaim feeders, and stacking and reclaim times.', 'stockpile'],
        ['09-calculator-belt-rating-converter.html', 'Calculator 9', 'Belt Rating Converter', 'Belt ratings in kN/m and PIW, equivalent classes, belt specification from the duty, cover thickness and grade, and belt order length.', 'convert'],
        ['10-calculator-belt-pull.html', 'Calculator 10', 'Belt Pull', 'Winch or drive pull through each section, staged pulling, least back tension, let-off brake torque and clamp loads.', 'pull'],
        ['11-calculator-material-trajectory.html', 'Calculator 11', 'Material Trajectory', 'Discharge point and stream trajectories to scale, lumps and fines, hood or deflector plate, moving head, spillage check and DXF export.', 'trajectory'],
        ['12-calculator-vvvf-starting-profile.html', 'Calculator 12', 'VVVF Starting Profile', 'VVVF starting curve with creep, pre-tension, jerk-limited S-curve and holds, and speed points for the drive.', 'startcurve'],
        ['13-calculator-idler-design.html', 'Calculator 13', 'Idler Design', 'Belt capacity, roll loads, bearing life, shaft, shell and wear checks for carry, impact and return idlers, flooded, vertical curve, falling lump and seized roll cases, and the base frame member.', 'idlerload'],
        ['14-calculator-pulley-design.html', 'Calculator 14', 'Pulley Design', 'Coming soon. Pulley shaft, shell, end discs, locking assemblies and bearings.', 'pulley'],
        ['15-calculator-belt-flap.html', 'Calculator 15', 'Belt Flap', 'Belt span natural frequency against roll rotation, resonant tensions, and the spacing, roll or tension change that clears it.', 'flap'],
        ['16-calculator-loading-zone-and-skirtboards.html', 'Calculator 16', 'Loading Zone and Skirtboards', 'Material acceleration length, skirtboard length and height, added belt tension and power, and slip on the belt cover.', 'skirt'],
        ['17-calculator-belt-turnover.html', 'Calculator 17', 'Belt Turnover', 'Turnover length for edge and centre tension in each load case, with the DIN 22101 guide length, belt sag and support spans.', 'turnover'],
        ['18-calculator-chute-flow.html', 'Calculator 18', 'Chute Flow', 'Preliminary stream speed and thickness through a hood, spoon or straight chute, exit speed against belt speed, and method limits.', 'chute'],
        ['19-calculator-belt-cover-wear-and-life.html', 'Calculator 19', 'Belt Cover Wear and Life', 'Cover wear rate from thickness readings, replacement and order dates, and belt life and cost per tonne for two options.', 'wear'],
        ['20-calculator-chute-liner-wear-life.html', 'Calculator 20', 'Chute Liner Wear Life', 'Liner wear rate and life at each position from thickness surveys, change-out date by planned shutdown, and liner options compared.', 'liner'],
        ['21-calculator-system-availability.html', 'Calculator 21', 'System Availability', 'Monte Carlo simulation of conveyors in line with surge storage: annual tonnes, surge needed for a target, planned shutdowns and downtime cost.', 'surgeline'],
        ['22-calculator-idler-failures-and-spares.html', 'Calculator 22', 'Idler Failures and Spares', 'Idler roll failures expected each year, replacement budget, spare rolls to hold, and whether planned group replacement pays.', 'spares'],
        ['23-calculator-conveyor-against-truck-and-train.html', 'Calculator 23', 'Conveyor Against Truck and Train', 'Fleet, fuel, power and capital for one haul by conveyor, truck or train, cost per tonne of each, payback, and the cheapest at each distance and tonnage.', 'haul'],
        ['24-calculator-belt-speed-control-savings.html', 'Calculator 24', 'Belt Speed Control Savings', 'Energy, cost and belt travel saved by slowing the belt when it is part full, from the hours at each load, with payback.', 'speedctl'],
        ['25-calculator-pocket-belt-capacity.html', 'Calculator 25', 'Pocket Belt Capacity', 'Capacity of a sidewall and cleat belt at steep inclines up to vertical, fill at the design rate, belt speed, and cleat options compared.', 'pocket']
    ];

    /* Icons: 24 x 24 line drawings in two colours. The outline is dark and the parts with class "r" are red
       (see .hb-icon in handbook.css): "rf" is a solid red fill, "rt" a light red fill and "kf" a solid dark fill. */
    var icons = {
        book: '<path d="M12 6.5C10.2 5.1 7.8 4.5 4 4.5v13c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2v-13c-3.8 0-6.2.6-8 2z"/><path class="r" d="M12 6.5v13"/><path class="r" d="M15 7.2V12l1.6-1.1 1.6 1.1V6.1"/>',
        layers: '<path class="rt" d="M12 4 3 8.5l9 4.5 9-4.5z"/><path class="r" d="M12 4 3 8.5l9 4.5 9-4.5z"/><path d="m3 12.5 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
        trough: '<path class="rt" d="M4.1 11.7 6.5 16.5h11l2.4-4.8C17 8 14.5 6.8 12 6.8S7 8 4.1 11.7z"/><path class="r" d="M4.1 11.7C7 8 9.5 6.8 12 6.8s5 1.2 7.9 4.9"/><path d="m2.5 8.5 4 8h11l4-8"/><path d="M9.5 19.5h5"/>',
        bolt: '<circle cx="12" cy="12" r="9.25"/><path class="rt" d="M13 6.5 8.5 13H12l-1 4.5 4.5-6.5H12z"/><path class="r" d="M13 6.5 8.5 13H12l-1 4.5 4.5-6.5H12z"/>',
        factory: '<path d="M3 20.5V10l5 3v-3l5 3v-3l5 3V3.5h3v17z"/><path d="M2 20.5h20"/><path class="r" d="M6 17h2.5M10.75 17h2.5M15.5 17h2.5"/>',
        roll: '<circle cx="10" cy="11.5" r="7.5"/><circle class="r" cx="10" cy="11.5" r="4.5"/><circle class="rf" cx="10" cy="11.5" r="1.6"/><path d="M10 19h11.5"/>',
        splice: '<path d="M2.5 7h19v10h-19z"/><path class="r" d="m11 7 2.5 2.5-2.5 2.5 2.5 2.5L11 17"/>',
        pulse: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M9 21h6M12 17v4"/><path class="r" d="M5.5 11h3l1.5-3.5 3 7 1.5-3.5h4"/>',
        checklist: '<rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5"/><path class="r" d="m8.5 13 2.5 2.5 4.5-5"/>',
        takeup: '<path d="M7.5 2.5v9M16.5 2.5v9"/><path d="M7.5 11.5a4.5 4.5 0 0 0 9 0"/><circle cx="12" cy="11.5" r="1"/><path d="M12 12.5V16"/><rect class="rt" x="7.5" y="16" width="9" height="5.5" rx="1"/><rect class="r" x="7.5" y="16" width="9" height="5.5" rx="1"/>',
        transfer: '<rect x="2" y="3.5" width="11" height="4.5" rx="2.25"/><rect x="11" y="16.5" width="11" height="4.5" rx="2.25"/><path class="r" d="M13.5 5.75c3 .25 5 2.75 5.5 7.25"/><path class="r" d="m17 11.3 2 1.95 1.7-2.25"/>',
        tripper: '<path d="M2 20.5h4.5l8.1-10.9"/><path d="M15.9 12.5 13 17.4"/><path d="M14.8 19h7.2"/><circle class="r" cx="16.6" cy="10.4" r="2.2"/><circle class="r" cx="13.3" cy="19" r="1.5"/>',
        hopper: '<path d="M3.5 3h17L15 10.5V13H9v-2.5z"/><rect class="r" x="3" y="15.5" width="18" height="5.5" rx="2.75"/><circle class="rf" cx="7.25" cy="18.25" r="1"/><circle class="rf" cx="16.75" cy="18.25" r="1"/>',
        curve: '<path class="r" d="M2.5 19H6A14 14 0 0 0 20 5V2.5"/><circle class="kf" cx="6" cy="5" r="1.1"/><path d="m6 5 9.5 9.5" stroke-dasharray="2 2.5"/>',
        flame: '<path class="rt" d="M12 2.5c.5 3.5 6 6 6 11.5a6 6 0 0 1-12 0c0-2.6 1.3-4.6 2.6-5.8.2 2.1 1.2 3.3 2.4 3.3 0-3.5-.7-6 1-9z"/><path class="r" d="M12 2.5c.5 3.5 6 6 6 11.5a6 6 0 0 1-12 0c0-2.6 1.3-4.6 2.6-5.8.2 2.1 1.2 3.3 2.4 3.3 0-3.5-.7-6 1-9z"/><path d="M12 19.5a2.3 2.3 0 0 1-2.3-2.3c0-1.4 1-2.4 2.3-3.9 1.3 1.5 2.3 2.5 2.3 3.9a2.3 2.3 0 0 1-2.3 2.3z"/>',
        bathtub: '<path d="M3 3v18h18"/><path class="r" d="M6 5.5c.6 5 2.2 8.5 5 9.5h3c2.8-1 4.4-4.5 5-9.5"/>',
        gear: '<path d="M19.33 10.96L21.60 11.70L21.50 13.35L19.17 13.84A7.4 7.4 0 0 1 17.92 16.44L19.00 18.57L17.76 19.68L15.77 18.37A7.4 7.4 0 0 1 13.04 19.33L12.30 21.60L10.65 21.50L10.16 19.17A7.4 7.4 0 0 1 7.56 17.92L5.43 19.00L4.32 17.76L5.63 15.77A7.4 7.4 0 0 1 4.67 13.04L2.40 12.30L2.50 10.65L4.83 10.16A7.4 7.4 0 0 1 6.08 7.56L5.00 5.43L6.24 4.32L8.23 5.63A7.4 7.4 0 0 1 10.96 4.67L11.70 2.40L13.35 2.50L13.84 4.83A7.4 7.4 0 0 1 16.44 6.08L18.57 5.00L19.68 6.24L18.37 8.23A7.4 7.4 0 0 1 19.33 10.96Z"/><circle class="r" cx="12" cy="12" r="3"/>',
        motor: '<rect x="3" y="7" width="13" height="10" rx="1.5"/><path d="M7 7v10M10 7v10M13 7v10"/><path class="r" d="M16 12h5.5"/><path class="r" d="M7.5 7V4.5h4V7"/><path d="M4.5 17v3.5M14.5 17v3.5M2.5 20.5h14"/>',
        power: '<path d="M6.6 6.6a7.5 7.5 0 1 0 10.8 0"/><path class="r" d="M12 3v8"/>',
        brake: '<circle cx="10" cy="13.5" r="7.5"/><circle cx="10" cy="13.5" r="2.5"/><rect class="rf" x="13.5" y="3" width="7" height="7.5" rx="1.5"/>',
        idler: '<rect class="r" x="8.25" y="14.5" width="7.5" height="3" rx="1.5"/><rect class="r" x="-3.75" y="-1.5" width="7.5" height="3" rx="1.5" transform="translate(4.6 12.2) rotate(-35)"/><rect class="r" x="-3.75" y="-1.5" width="7.5" height="3" rx="1.5" transform="translate(19.4 12.2) rotate(35)"/><path d="M2.5 21h19"/><path d="M5 17.5V21M19 17.5V21M12 17.5V21"/>',
        pulley: '<rect class="rt" x="6" y="4" width="12" height="16" rx="1.5"/><rect class="r" x="6" y="4" width="12" height="16" rx="1.5"/><path class="r" d="M9 4v16M15 4v16"/><path d="M1.5 12H6M18 12h4.5"/>',
        calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path class="r" d="M8.5 6.5h7v3h-7z"/><g class="kf"><circle cx="8.75" cy="13.5" r=".9"/><circle cx="12" cy="13.5" r=".9"/><circle cx="15.25" cy="13.5" r=".9"/><circle cx="8.75" cy="17.5" r=".9"/><circle cx="12" cy="17.5" r=".9"/><circle class="rf" cx="15.25" cy="17.5" r=".9"/></g>',
        search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
        takeuptravel: '<path d="M6 2.5v9M15 2.5v9"/><path d="M6 11.5a4.5 4.5 0 0 0 9 0"/><circle cx="10.5" cy="11.5" r="1"/><path d="M10.5 12.5V16"/><rect x="6" y="16" width="9" height="5.5" rx="1"/><path class="r" d="M20 5v14"/><path class="r" d="m18 7 2-2 2 2M18 17l2 2 2-2"/>',
        overflow: '<path class="rt" d="M4 6.5C6 4 8 3 10 3c2.5 0 4.2 1.3 5 2.6V15l-3 5.5H7L4 15z"/><path d="M4 5.5V15l3 5.5h5l3-5.5V7"/><path class="r" d="M4 6.5C6 4 8 3 10 3c2.8 0 4.6 1.6 6 3.8 1.2 1.8 2 4.4 2.3 7.2"/><circle class="rf" cx="18.5" cy="17.2" r=".9"/><circle class="rf" cx="18.6" cy="20.4" r=".8"/>',
        rollsize: '<circle cx="12" cy="10.5" r="8"/><circle cx="12" cy="10.5" r="4.5"/><circle class="rf" cx="12" cy="10.5" r="1.5"/><path class="r" d="M4 22h16M4 20.5v3M20 20.5v3"/>',
        hcurve: '<path d="M12 21A9 9 0 0 0 3 12"/><path d="M19 21A16 16 0 0 0 3 5"/><circle class="rf" cx="3" cy="21" r="1.2"/><path class="r" d="m3 21 8.8-8.8" stroke-dasharray="2 2.5"/>',
        transition: '<path d="M3 3.5v8"/><path d="M3 4.5 18.5 10.5"/><path d="M3 10.5h15.5"/><circle cx="18.5" cy="13.5" r="3"/><path class="r" d="M3 20.5h15.5M3 19v3M18.5 19v3"/>',
        stockpile: '<path class="rt" d="M2.5 19.5 12 8l9.5 11.5z"/><path d="M2.5 19.5 12 8l9.5 11.5"/><path d="M1.5 19.5h21"/><path class="r" d="M2.5 3 10.8 4.7"/><circle class="r" cx="12" cy="5" r="1.2"/>',
        convert: '<path d="M4 8h15"/><path d="m16 5 3 3-3 3"/><path class="r" d="M20 16H5"/><path class="r" d="m8 13-3 3 3 3"/>',
        pull: '<path d="M2 12.5h16"/><circle cx="18" cy="16" r="3.5"/><circle cx="18" cy="16" r="1"/><path d="M14.5 21.5h7"/><path class="r" d="M3.5 7.5h9"/><path class="r" d="m10 5 2.5 2.5L10 10"/>',
        trajectory: '<circle cx="6.5" cy="8" r="3.5"/><path d="M1.5 4.5h5M1.5 11.5h5"/><path class="r" d="M6.5 4.5c5.5 0 10 4 11.5 13"/><path d="M12 20.5h10"/><circle class="rf" cx="18.3" cy="17.6" r="1.1"/>',
        tension: '<path d="M3 3v18h18"/><path class="r" d="M5.5 16 14 7v10l5.5-1.5"/><circle class="kf" cx="14" cy="7" r="1.1"/>',
        startcurve: '<path d="M3 3v18h18"/><path d="M5.5 8h14.5" stroke-dasharray="2 2.5"/><path class="r" d="M5.5 18H8c4.5 0 4.5-10 9-10h3"/>',
        idlerload: '<rect x="8.25" y="15.5" width="7.5" height="3" rx="1.5"/><rect x="-3.75" y="-1.5" width="7.5" height="3" rx="1.5" transform="translate(4.6 13.2) rotate(35)"/><rect x="-3.75" y="-1.5" width="7.5" height="3" rx="1.5" transform="translate(19.4 13.2) rotate(-35)"/><path d="M2.5 21.5h19"/><path class="r" d="M12 2.5v9"/><path class="r" d="m9 8.5 3 3 3-3"/>',
        flap: '<path class="r" d="M3 11c3-6.5 6-6.5 9 0s6 6.5 9 0"/><path d="M3 11c3 6.5 6 6.5 9 0s6-6.5 9 0" stroke-dasharray="2 2.5"/><circle cx="3.2" cy="18.5" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/><circle cx="20.8" cy="18.5" r="1.7"/>',
        skirt: '<path class="rt" d="M6.5 13.4 9.3 17h5.4l2.8-3.6V10c-3.2-1.9-7.8-1.9-11 0z"/><path d="m2.5 8.5 6.6 9h5.8l6.6-9"/><path class="r" d="M6.5 3.5v8.7M17.5 3.5v8.7"/><path d="M8.5 20.5h7"/>',
        turnover: '<path class="rt" d="M2.5 6.5v11C7 17.5 9.7 14.7 12 12 9.7 9.3 7 6.5 2.5 6.5z"/><path d="M2.5 6.5c8.5 0 10.5 11 19 11"/><path d="M2.5 17.5c8.5 0 10.5-11 19-11"/><path class="r" d="M2.5 5v14M21.5 5v14"/>',
        chute: '<path d="M5 3.5c6 0 9.5 3 9.5 8.5"/><path d="M10.5 12.5c0 4.2 2.5 6.6 7.5 7"/><path class="r" d="M3 6.5c5.7 0 8.9 1.7 9.4 6.5.3 2.6 2 3.8 5.6 4.2"/><path d="M12.5 22.3h9.5"/>',
        wear: '<path d="M3 3v18h18"/><path class="r" d="M5.5 6 19 15.5"/><path d="M5.5 16h14.5" stroke-dasharray="2 2.5"/><circle class="rf" cx="9" cy="8.4" r="1"/><circle class="rf" cx="13.5" cy="11.6" r="1"/>',
        surgeline: '<rect x="1.5" y="9" width="5.5" height="6" rx="1"/><rect x="17" y="9" width="5.5" height="6" rx="1"/><path class="rt" d="M9 5h6v9.5L12 18l-3-3.5z"/><path class="r" d="M9 5h6v9.5L12 18l-3-3.5z"/><path d="M7 12h2M15 12h2"/>',
        liner: '<path d="M3 3v18"/><path class="rt" d="M6 3v18h3.5c1.8-1.6 1-3.6-.3-5.2-1.6-2-1.7-4.3 0-6.2C10.7 8 11 5 10 3z"/><path class="r" d="M6 3v18h3.5c1.8-1.6 1-3.6-.3-5.2-1.6-2-1.7-4.3 0-6.2C10.7 8 11 5 10 3z"/><path d="m21 4-6.5 6.2M21 10l-5.5 5.2"/><circle class="kf" cx="13.3" cy="11.4" r="1.1"/><circle class="kf" cx="14.3" cy="16.4" r="1.1"/>',
        spares: '<rect x="2.5" y="4" width="13" height="5" rx="1.5"/><rect x="2.5" y="11.5" width="13" height="5" rx="1.5"/><path class="r" d="m18.2 4.5 3.8 4M22 4.5l-3.8 4"/><path class="r" d="m17.8 14 1.7 1.9 3-3.9"/><path d="M2.5 20.5h19"/>',
        haul: '<path d="M2 2.5h10.5L11 7.5H4.3z"/><path d="M13.5 7.5V4h3.7L20 7.5"/><path d="M4 9.3h16.5V7.5H13.5"/><circle cx="7" cy="10" r="1.7"/><circle cx="16.8" cy="10" r="1.7"/><path class="rt" d="M2 14.5h8.5l-1.3 4H3.3zM12.5 18.5v-4H17V13h4.5v5.5z"/><path class="r" d="M2 14.5h8.5l-1.3 4H3.3zM12.5 18.5v-4H17V13h4.5v5.5zM10 18.5h2.5"/><circle class="r" cx="4.7" cy="19.7" r="1"/><circle class="r" cx="7.8" cy="19.7" r="1"/><circle class="r" cx="15" cy="19.7" r="1"/><circle class="r" cx="19" cy="19.7" r="1"/><path d="M1.5 22.2h21"/>',
        speedctl: '<path d="M4 14.5a8 8 0 0 1 16 0"/><path d="M4.8 11 6.6 11.8M8 7.6 9.2 9.2M19.2 11l-1.8.8"/><path class="r" d="M12 14.5 15.8 8.6"/><circle class="rf" cx="12" cy="14.5" r="1.3"/><rect x="2.5" y="18" width="19" height="4" rx="2"/>',
        pocket: '<path class="rt" d="M9.4 17.6 5.2 14.7 13 12.2zM15.2 8.9 11 6 18.8 3.5z"/><path class="r" d="M5.2 14.7 13 12.2M11 6 18.8 3.5"/><path d="M6 22.5 20.5 1.5"/><path d="M8.9 18.3 2.8 14.1M14.7 9.9 8.6 5.7"/><path d="M12 22.5h9.5"/>'
    };

    /* An icon as an <svg> element. The markup above is fixed text in this file, never page or user content. */
    function icon(name, className) {
        var holder = document.createElement('span');
        holder.innerHTML = '<svg class="hb-icon' + (className ? ' ' + className : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (icons[name] || '') + '</svg>';
        return holder.firstChild;
    }

    /* "chapter04.html", "chapter04" (clean URLs) and "/" all resolve sensibly */
    function pageName(path) {
        var name = path.split('/').pop() || 'index';
        return name.replace(/\.html?$/i, '') || 'index';
    }

    var current = pageName(location.pathname);
    var currentIndex = -1;
    for (var i = 0; i < chapters.length; i++) {
        if (pageName(chapters[i][0]) === current) { currentIndex = i; }
    }
    var currentCalc = -1;
    for (var j = 0; j < calculators.length; j++) {
        if (pageName(calculators[j][0]) === current) { currentCalc = j; }
    }

    function span(className, text) {
        var s = document.createElement('span');
        s.className = className;
        s.textContent = text;
        return s;
    }

    /* Every page in contents order, for the contents list and search */
    var pages = [];
    chapters.forEach(function (ch, i) {
        pages.push({ file: ch[0], label: 'Chapter ' + (i + 1), name: (i + 1) + '. ' + ch[1], title: ch[1], desc: ch[2], icon: ch[3] });
    });
    calculators.forEach(function (calc) {
        pages.push({ file: calc[0], label: calc[1], name: calc[1].replace(/^\D*/, '') + '. ' + calc[2], title: calc[2], desc: calc[3], icon: calc[4] || 'calculator', calc: true });
    });

    /* ── Sidebar chapter and calculator menus ── */
    function menuLink(href, text, iconName, active) {
        var a = document.createElement('a');
        a.href = href;
        a.appendChild(icon(iconName));
        a.appendChild(span('', text));
        if (active) {
            a.className = 'chapter-active';
            a.setAttribute('aria-current', 'page');
        }
        return a;
    }
    var menu = document.getElementById('chapterMenu');
    if (menu) {
        chapters.forEach(function (ch, i) {
            menu.appendChild(menuLink(ch[0], pages[i].name, ch[3], i === currentIndex));
        });
    }
    var calcMenu = document.getElementById('calcMenu') || menu;
    if (calcMenu) {
        calculators.forEach(function (calc, i) {
            calcMenu.appendChild(menuLink(calc[0], pages[chapters.length + i].name, pages[chapters.length + i].icon, i === currentCalc));
        });
    }

    /* ── Contents lists on the handbook landing page and the 404 page ──
       index.html carries both lists as static links (for search engines and no-script readers), with an empty
       .chapter-icon in each title for the icon added here. A list is only built here if the page leaves it empty. */
    function contentsItem(p) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = p.file;
        a.className = 'chapter-link';
        var title = span('chapter-title', '');
        title.appendChild(span('chapter-icon', ''));
        title.appendChild(document.createTextNode(p.name));
        a.appendChild(title);
        if (p.desc) { a.appendChild(span('chapter-desc', p.desc)); }
        li.appendChild(a);
        return li;
    }
    var byName = {};
    pages.forEach(function (p) { byName[pageName(p.file)] = p; });
    [['chapterIndex', false], ['calcIndex', true]].forEach(function (list) {
        var ol = document.getElementById(list[0]);
        if (!ol) { return; }
        if (!ol.children.length) {
            pages.forEach(function (p) {
                if (!!p.calc === list[1]) { ol.appendChild(contentsItem(p)); }
            });
        }
        Array.prototype.forEach.call(ol.querySelectorAll('a[href]'), function (a) {
            var p = byName[pageName(a.getAttribute('href'))];
            var slot = a.querySelector('.chapter-icon');
            if (!p || !slot) { return; }
            slot.setAttribute('aria-hidden', 'true');
            if (!slot.firstChild) { slot.appendChild(icon(p.icon)); }
        });
    });

    /* Shared with handbook.js (search) and the 404 page */
    window.Handbook = {
        pages: pages,
        pageName: pageName,
        icon: icon
    };
})();
