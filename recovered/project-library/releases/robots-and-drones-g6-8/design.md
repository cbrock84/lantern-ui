# Robots and Drones, Grades 6 to 8: course design

Release: **2027-02-09** (D338, 2nd Tuesday). The build starts at T-5 weeks (2027-01-05). This design was written on 2026-10-27 for the agent that builds the course in rocket-and-raven-press `scripts/course-gen`.

- **Slug:** `robots-and-drones-g6-8`. **Title:** Robots and Drones Grades 6 to 8. **Imprint:** Rocket & Raven. **Cast:** Rocket, Raven and Nova at bible ages (about 10 to 12; never "teens"), the same cast as Sports Physics and Cells and Systems 6-8. Free, no ads, no tracking.
- **Promise on /releases:** "How robots and drones sense, decide and move: sensors, motors and feedback loops."
- **Keys:** `6th_8th_coding_cs` and `6th_8th_science`. The backlog's "add robotics sources first" is done: 26 pages were opened on 2026-10-27 and added through lantern-ui `standards/planned-sources.json` (PR #154). In `sources.json` they carry origin "planned course design" and `planned_for: robots-and-drones-g6-8`. Move each one you use into the course SOURCES.md, then rebuild. The `build_sources.py` slug rules map `-g6-8` to `6th_8th`. Add the course's series or subject to `SERIES_SUBJECTS`/`SLUG_SUBJECTS` so it maps to both keys (`coding_cs` and `science`), or `_courses` will list the wrong keys.
- **Frameworks:**
  - CSTA 2017 Level 2: 2-CS-01, 2-CS-02, 2-CS-03, 2-AP-10, 2-AP-11, 2-AP-12, 2-AP-13 and 2-AP-17. All are in `rules.mjs`, and their text is in the CSTA 2017 PDF, now listed under `6th_8th_coding_cs`.
  - NGSS: MS-ETS1-1 to MS-ETS1-4 and MS-PS2-1 to MS-PS2-2. Teach forces qualitatively, within the NGSS assessment boundaries, as Sports Physics does.

## Recommended length (D341)

**10 weeks, six days a week (Monday to Friday plus a Saturday "Field Day"), about 20 minutes a day.** The real scope comes to ten weeks:

- what a robot is: 1 week
- sensors: 2 weeks (touch, light and infrared; distance by echo)
- actuators and motors: 1 week
- feedback control: 1 week
- programming a robot: 2 weeks (algorithms and flowcharts; loops, conditionals and testing)
- how drones fly: 2 weeks (lift and thrust; propeller pairs, torque and steering)
- drone safety and rules: 1 week

The engineering design capstone runs inside weeks 9 and 10. Cutting to 6 or 8 weeks would drop either the second programming week (2-AP-12 needs nested control structures) or the second flight week (propeller pairs, the core "how drones fly" idea). Twelve weeks would mean padding. Every day runs 10+ minutes (`check-weeks.mjs`); aim for 18 to 22.

## Course shape (Sports Physics pattern)

- **Band:** G6+.
- **Monday:** a phenomenon with the crew. Put a `pic()` after the story.
- **Tuesday:** the mechanism, with a `flowchart`, `table` or `steps`.
- **Wednesday, "Robot Lab":** hands-on and unplugged, with a `safety` callout, `steps`, a data `table`, one checked result and a `journal`.
- **Thursday:** read real data. Use a described table (NASA quadcopter rules, Ingenuity specs, FAA rules), with the source named in words.
- **Friday:** connect to everyday life and review.
- **Saturday, "Field Day":** a `partner` family activity, a `grownup` note, a `recap`, at least one checked activity and a `journal`.
- **No paid hardware:** no robot kit, drone, microcontroller, app, account or download is ever required. Students program robots in three ways:
  1. **"Be the Robot"** (unplugged). One person is the robot and follows a written program exactly. The others write it in pseudocode or flowcharts on a masking-tape grid on the floor.
  2. **Paper robots and sensor stand-ins.** A flashlight and a white or black paper strip stand in for a light sensor. Clapping and counting stand in for an echo.
  3. **Stepped figures in the lesson.** The browser runs a robot or drone model, and the student steps through the program (see Figures).

  `order`, `sequence` and `choose` check the programs: which line comes next, what the robot does on step 4, where it stops.
- **Real robots and drones** appear as NASA examples only (the Perseverance rover's IMU and HazCams; the Ingenuity helicopter). No brands, products, companies or kits are named (content rules).

## Running story: "Scout and the Big Course"

The crew builds **Scout**, a cardboard-box rover they program by "being the robot". Their goal is to get Scout through an obstacle course on the hallway floor (masking tape, books for walls, a paper "cliff edge"). Scout starts dumb, and each week it gains one capability: a touch "bumper", a light "eye" for line following, an echo "ear" for distance, wheels as actuators, and a feedback loop that keeps it on the line.

From week 7 the crew asks how Nova flies. **Nova (she) is the crew's AI companion drone, never "a robot"** (bible, D86). She can describe her own four propellers, using only the facts in the NASA quadcopter guide. She gives hints, never answers.

In weeks 9 and 10 the crew designs a **delivery challenge**: Scout carries a paper "sample" across the course while "Nova" (a paper-helicopter stand-in, or the figure) scouts the route. They use criteria and constraints, test, improve and write the Robots and Drones report.

Rocket rushes to try things. Raven asks "What do you notice?" and reads the data. Nova hints. Nova never flies in a real-world activity: the students do not fly anything outdoors.

## Week by week

The source names below are `title` fields in `sources.json`. CS means key `6th_8th_coding_cs` and SCI means key `6th_8th_science`. A † marks an entry added on 2026-10-27; everything else was already listed.

| Week | Title | What happens | Standards | Sources it relies on |
| --- | --- | --- | --- | --- |
| 1 | What Makes a Robot? | sense, decide, act; autonomous versus remote-controlled; NASA robots (arms, rovers, scouts); meet Scout | 2-CS-01, MS-ETS1-1 | What Is Robotics? (NASA)† CS; CSTA 2017 PDF† CS; MS-ETS1-1 (NGSS) SCI |
| 2 | Robot Senses I: Touch and Light | bumper switches; light and infrared sensors; the rover's IMU and hazard cameras; Robot Lab: a flashlight "light sensor" reads black and white strips | 2-CS-02 | Exploring Robotics, Unit D (Brooklyn College)† CS; Mars 2020 Perseverance rover components (NASA)† CS; Motion Sensors Explainer (W3C)† CS |
| 3 | Robot Senses II: Echoes | ultrasonic distance from time of flight: distance = speed × time ÷ 2; the speed of sound is about 1,100 ft/s (335 m/s); Robot Lab: clap-and-echo timing outdoors, or the `echo-ranger` figure | 2-CS-02, MS-PS2-2 (context) | Exploring Robotics, Unit D† CS; Speed of Sound (NASA Glenn)† CS, SCI |
| 4 | Actuators and Feedback | motors and wheels as actuators; open loop versus closed loop; sensor, controller, actuator (the thermostat example); Scout follows a line with a feedback rule | 2-CS-02, 2-AP-12 | Understanding Space 4.3.1, Space Vehicle Control Systems (NASA S3VI)† CS, SCI |
| 5 | Programs as Algorithms | flowcharts and pseudocode for Scout; variables (speed, distance) with clear names; "Be the Robot" on a tape grid | 2-AP-10, 2-AP-11, MS-ETS1-4 | CSTA 2017 PDF† CS; MS-ETS1-4 (NGSS)† SCI |
| 6 | Loops, Ifs and Bugs | nested loops and compound conditionals (if bumper OR cliff, then back up); decompose the course into subproblems; test with a range of cases; troubleshoot a "broken" Scout | 2-AP-12, 2-AP-13, 2-AP-17, 2-CS-03 | CSTA 2017 PDF† CS; Mars 2020 rover components† (hazard avoidance as a real example) |
| 7 | How Drones Lift | propellers push air down and the air pushes the drone up (Newton's third law); lift versus weight: up, hover, down (the NASA 4 N quadcopter); thrust; Robot Lab: a paper spinner (see open questions) | MS-PS2-1, MS-PS2-2 | Advanced Air Mobility: The Science Behind Quadcopters (NASA)† SCI, CS; What is Lift?† SCI; What is Thrust?† SCI; Propeller Thrust† SCI; 4.4 Newton's Third Law (OpenStax)† SCI; Newton's Laws of Motion (NASA Glenn) SCI; MS-PS2-1 (NGSS)† SCI |
| 8 | Propeller Pairs | each propeller twists the body (torque); two spin clockwise and two counterclockwise so the twists cancel; speed up one pair to turn (yaw); tilt to move sideways; Ingenuity's two counter-rotating rotors; how a drone knows its tilt (accelerometer and gyroscope) | MS-PS2-1, MS-PS2-2, 2-CS-02 | Science Behind Quadcopters (NASA)†; Torque (Moment) (NASA Glenn)† SCI; 10.6 Torque (OpenStax, teacher background)† SCI; Ingenuity Landing Press Kit (JPL)†; Motion Sensors Explainer (W3C)† |
| 9 | Flying Safely and Legally | FAA recreational rules; TRUST; registration and the 250 g line; under-13s; Remote ID; B4UFLY; No Drone Zones; school drone clubs; the capstone brief | MS-ETS1-1, MS-ETS1-2 | Recreational Flyers (FAA)†; TRUST (FAA)†; How to Register Your Drone (FAA)†; Remote Identification of Drones (FAA)†; B4UFLY (FAA)†; Educational Users (FAA)†; No Drone Zone (FAA)†; AMA Safety (link only)† (all SCI) |
| 10 | The Delivery Challenge | Ingenuity as a scout for a rover (72 flights; first powered, controlled flight on another planet); design, test and improve Scout's delivery program and route; compare designs against criteria; the report | MS-ETS1-1 to MS-ETS1-4, 2-AP-13, 2-AP-17 | Ingenuity Mars Helicopter (NASA)† SCI; Ingenuity Landing Press Kit† ; MS-ETS1 arrangement (NGSS) SCI; MS-ETS1-4† SCI |

Coordinate with the **2026-12-22 small drop**, which builds a "drone propeller pairs" figure for Sports Physics 6-8 (backlog). Reuse that figure in week 8 rather than drawing a second one. Build it from the NASA quadcopter guide's rules so both courses agree.

## Stepped figures worth building (scripts/figures, D320 pattern)

Every constant is cited in the figure header, as `signal-trip.mjs` does. All figures use real units, and example values are labeled.

1. **`propeller-pairs` (week 8; shared with the Dec 22 drop).** A top view of the NASA guide's quadcopter: weight 4 N, props 1 and 3 one way and 2 and 4 the other (the guide's figure 10).
   - Steps: all at 1 N, so total lift 4 N (hover); all at 1.2 N (rise); one side faster (tilt and drift); pair 1 and 3 faster (yaw counterclockwise, the guide's rule).
   - Readouts: total lift versus 4 N, and net torque direction. The lift numbers are example values chosen with the guide's rules.
2. **`lift-vs-weight` (week 7).** A side view with a slider for total lift from 0 to 6 N against the 4 N weight. The readout says up, hover or down (NASA guide rule 1).
3. **`echo-ranger` (week 3).** A sensor sends a ping, it bounces off a wall, and the echo comes back, with a time readout in milliseconds.
   - Speed = 1,100 ft/s (NASA Glenn), which is 335.3 m/s (× 0.3048 m/ft; confirm the factor in the NIST Guide to the SI Appendix B.8 entry already in `6th_8th_science` before using it; it was not re-opened for this design).
   - Wall at 0.5 m gives an echo in 2.98 ms; 2 m gives 11.9 ms. Distance = speed × time ÷ 2.
4. **`line-follower` (week 4).** Scout above a black line, with one light sensor. Open-loop steps drift off the line. Closed-loop steps go sensor, then "if dark, turn left; else turn right", then actuator, and stay on it. The readout shows each sense-decide-act cycle. The thermostat terms (sensor, controller, actuator) come from NASA S3VI.
5. **`ingenuity-rotors` (week 8 or 10).** Two counter-rotating rotors, each 1.2 m across, at about 2,400 rpm (JPL press kit). Step the rotation and show the torques cancelling. Mass is 1.8 kg (JPL). Do not show an rpm on Earth: none was opened.

## Safety notes

**The course never asks a student to fly a drone.** Flight is taught with figures, paper models and NASA examples. Week 9 teaches the rules so a family that already owns a drone, or gets one later, flies legally and safely. Every flight fact is quoted from the FAA pages:

- A recreational flyer must pass TRUST (free, online) and carry proof of passing.
- Fly only for fun. Keep the drone within visual line of sight. Fly at or below 400 feet in uncontrolled (Class G) airspace. Controlled airspace near airports needs FAA authorization.
- Register a drone unless it is 0.55 lb (250 g) or less and flown under the recreational exception. **The person registering must be 13 or older**, so a younger owner needs someone 13 or older (a grown-up) to register.
- Follow a recognized community-based organization's safety guidelines, and check B4UFLY before flying.
- Respect No Drone Zones and Temporary Flight Restrictions, which include major sporting events.

Add these course rules, which are ours rather than FAA facts:

- An adult supervises any real flight, every time.
- Never fly near people, roads, pets or younger children.
- Keep fingers, hair and loose clothing away from spinning propellers.
- Never fly indoors near faces.
- Stop at once if anything feels unsafe.

Put a `grownup` note on Week 9 Saturday that says:

- the rules above
- who must take TRUST
- who registers a drone (13 or older)
- that drones flown for school fall under the FAA's educational-user rules, so a school drone club should read the FAA's Educational Users page
- that the course never requires a drone

**Money rule:** never mention the registration fee; the FAA page states one. Use no brand or product names.

**Robot labs:** masking tape on floors only where a grown-up says, nothing on stairs, and a flashlight never shone in eyes. Clap-and-echo timing happens outdoors, away from roads, with a grown-up choosing the spot (the Sports Physics rules). Scissors and cardboard get a `safety` callout.

**Other:** never ask for the student's name, home or school. Nova is never called a robot.

## Open questions for the builder

- **Paper spinner (paper helicopter) lab, week 7:** no source has been opened yet for its build steps or for why it spins. Open a NASA or university activity page and add it to `planned-sources.json` before using the lab. If none is found, swap in the `lift-vs-weight` figure plus a "push air, feel the push" fan or hand demo that needs no new facts.
- **Ingenuity rpm on Earth:** search results say about 500 rpm on Earth, but only from non-NASA pages, so leave it out unless a NASA page states it.
- **NASA S3VI chapter:** it is a textbook chapter (Understanding Space) hosted by NASA, so treat it as a fact source only. Don't copy its figures. Its 20 C (75 F) thermostat example has a conversion error (20 C is 68 F), so don't repeat the numbers.
- **A real block-based robot simulator** (an open-source online lab) could be offered as an optional "If you have a computer" callout. It is not in `sources.json`, has a German-language home page, and needs a privacy and age check before any lesson names it. The recommendation is to leave it out of version 1.
- **Series name:** "Code Crew" (coding) or a new robotics series? The choice decides the `build_sources.py` key mapping and the catalog filter. The recommendation is Code Crew with `SLUG_SUBJECTS` set to `['coding_cs', 'science']`.
