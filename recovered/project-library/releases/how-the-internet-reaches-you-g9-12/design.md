# How the Internet Reaches You, Grades 9 to 12: course design

Release: **2027-01-12** (D338, 2nd Tuesday). The build starts at T-5 weeks (2026-12-08). This design was written on 2026-10-27 for the agent that builds the course in rocket-and-raven-press `scripts/course-gen`.

- **Slug:** `how-the-internet-reaches-you-g9-12`. **Title:** How the Internet Reaches You Grades 9 to 12. **Imprint:** Rocket & Raven, Code Crew series. **Cast:** the High-School Crew (Comet, Wren and Nova; D174, D225). Free, no ads, no tracking.
- **Promise on /releases:** "How data travels from a server to your screen: packets, Wi-Fi, fiber and satellites." Every week below keeps that promise. Satellites get their own week (week 8).
- **Key:** `9th_12th_coding_cs`. Its sources are in lantern-ui `standards/sources.json`. Entries with origin "planned course design" and `planned_for: how-the-internet-reaches-you-g9-12` were opened for this course on 2026-10-27 and come from `standards/planned-sources.json` (lantern-ui PR #154). Move each one you use into the course SOURCES.md as you write, then rebuild.
- **Frameworks:** CSTA K-12 CS Standards (2017), Level 3A: 3A-NI-04 to 3A-NI-08. Support codes: 3A-CS-01 and 3A-CS-02 (layers and abstraction). AP CSP Big Idea 4 (Computer Systems and Networks) is context only. Write "practices CSTA Level 3A standards; not an AP course and not affiliated with College Board" (D177 wording). Never write "aligned to".

## Recommended length (D341)

**12 weeks, six days a week (Monday to Friday plus a Saturday "Mission Quest"), about 20 minutes a day.** Twelve topics carry the course, each a real step on the path from typing a URL to seeing a page:

1. URL and request
2. Packets
3. Addresses
4. TCP and UDP
5. DNS
6. Routers and ISPs
7. Cables
8. Wireless and satellites
9. HTTPS and encryption
10. Attacks
11. Scale
12. Recommendations

The five CSTA codes are mostly security codes (3A-NI-05 to 08), and they need four weeks on their own if they are to be practiced, not just named. A shorter course would mean dropping cables, satellites or scalability, which the release promised. Every day runs 10+ minutes (`check-weeks.mjs`). Aim for 18 to 22 minutes with the `minutes.mjs` audit.

It does not require Intro to Computer Science Grades 9 to 10. Intro CS week 11 covers a paper relay network in one week. This course goes much deeper and reteaches what it needs in week 2.

## Course shape (same as intro-cs and data-society)

- **Band:** G6+ (22-word sentence cap, 80 to 150 word day stories).
- **Monday:** the phenomenon and the crew. Put a `pic()` of the lesson picture after the story.
- **Tuesday:** the mechanism, with a `flowchart`, `table` or `steps`.
- **Wednesday, "Packet Lab":** unplugged. Use paper packet cards, string, sticky notes and a timer. Include a `safety` callout, `steps`, a data `table`, one checked result and a `journal`.
- **Thursday:** read real data. Use a described table from a source (RFC field sizes, the FCC speed guide, the NASA orbit altitudes, the IANA root list), with the source named in words. No links in lessons.
- **Friday, "Impact Friday":** the security, fairness or reliability side. 3A-NI-05 to 08 live here from week 9 on.
- **Saturday, "Mission Quest":** a `partner` family activity, a `grownup` note, a `recap`, at least one checked activity and a `journal`.
- **Activities:** use `order` for the steps of a trip, `sequence` for the protocol layers, `truefalse` for misconceptions ("most international data goes by satellite" is false, per NOAA), and `choose` for any calculation. Typed answers match by substring, so put number answers in `choose`.
- **Unplugged or browser-only:** no account, app, terminal, network tool, router login or paid service. An optional `callout('If you have a computer (optional)')` may describe what a family could look at. It never carries a checked answer, and the same task is always doable on paper the same day. Never ask students to scan, probe or log into any network. That is also the legal and ethical line for 3A-NI-05.

## Running story: "The Long Way Home Page"

This continues Starling Commons, the invented community maker hall from Data and Society. The Commons puts its weekly bulletin online. A member (ID M17, invented, no name) says the page "takes forever" on the library computers but is quick on a phone. A cousin far away (invented, unnamed, "across an ocean") cannot load it at all some evenings. The council asks the crew: **"Why is our page slow, and how do we keep it safe?"**

- **Comet** wants to fix it fast and build something.
- **Wren** wants to trace each step and measure it.
- **Nova** (she) offers tools and hints. She never gives the answer, and the students decide.

Each week the crew follows one more step of the page's trip, and the students keep a "Trip Log" in `journal` blocks. In week 12 they present a Network Report to the council: where the time goes, plus security recommendations with their tradeoffs.

Everything is fiction: no real companies, ISPs, cable names, apps, brands, breaches, people or news events. Scenarios that need real-world flavor are labeled "a made-up example". The crew are about 15 to 16 (bible amendment). Nova is never "a robot".

## Week by week

The source names below are the `title` fields in `sources.json` (key `9th_12th_coding_cs`). A † marks an entry added on 2026-10-27 for this course.

| Week | Title | What happens (Commons thread) | CSTA | Sources it relies on |
| --- | --- | --- | --- | --- |
| 1 | From a URL to a Page | M17's complaint; break the URL into scheme, name and path; the request and response; "Internet" versus "Web"; why the Internet is built from packets (ARPANET origin, history only) | 3A-NI-04, 3A-CS-02 | RFC 9110 HTTP Semantics†; RFC 1034†; Internet History (Computer History Museum, link only)†; CSTA 2017 PDF |
| 2 | Packets | the bulletin is split into numbered packets; Packet Lab: send a paper "page" as 12 packet cards by three routes and rebuild it; bandwidth in bits per second | 3A-NI-04 | CS101 The Internet†; CS101 Networking (Introduction)†; RFC 791† |
| 3 | Addresses | every device needs a unique address; IPv4 is 32 bits and IPv6 is 128 bits (count both); private home addresses; who hands out addresses | 3A-NI-04 | RFC 791†; RFC 8200†; RFC 1918†; Number Resources (IANA)† |
| 4 | Reliable Delivery | TCP's handshake, sequence numbers, acknowledgments and resends; UDP for live audio; Packet Lab: lose two cards on purpose and recover them | 3A-NI-04 | RFC 9293†; RFC 768† |
| 5 | Names to Numbers (DNS) | why the library computer stalls before anything loads; the DNS tree from root to name; 13 named root authorities; caching | 3A-NI-04 | RFC 1034†; Root Servers (IANA)†; What Does ICANN Do?† |
| 6 | Routers and ISPs | routers compare addresses to pick the next hop; hop counts (Stanford's 11 and 19 hops); networks of networks; BGP in one paragraph; the "last mile"; what speed an activity needs | 3A-NI-04 | CS101 The Internet†; RFC 4271†; Broadband Speed Guide (FCC)†; Number Resources† |
| 7 | Under the Ocean | the cousin's packets cross a seafloor fiber cable; over 95 percent of international data goes by cable, not satellite; light in glass travels at about 2/3 the speed of light; latency math | 3A-NI-04 | Submarine Cables (NOAA)†; CODATA speed of light (NIST)†; CS101 Networking (Introduction)† |
| 8 | Through the Air | Wi-Fi and cellular radio; the 6 GHz Wi-Fi band; satellites (low, medium and geosynchronous orbit); why a geosynchronous link adds about half a second | 3A-NI-04 | FCC 6 GHz order†; Catalog of Earth Satellite Orbits (NASA)†; CODATA speed of light†; NASA Space Place "What Is a Satellite?" (opened 2026-10-27, not yet in sources.json: add it if used) |
| 9 | The Lock in the Address Bar (HTTPS) | what TLS promises (no eavesdropping, tampering or forgery); the handshake; symmetric keys; AES key sizes; unplugged cipher lab with a paper substitution wheel, then why real ciphers are different | 3A-NI-06, 3A-NI-07 | RFC 8446†; FIPS 197 (AES)†; RFC 9110† |
| 10 | When Things Attack | phishing, malware and denial of service against the Commons; what each one does to sensitive data; spotting phishing signs on invented messages | 3A-NI-05 | Phishing (NIST)†; Recognize and Report Phishing (CISA)†; Understanding Denial-of-Service Attacks (CISA)†; CSTA 2017 PDF |
| 11 | Built to Scale | a busy night breaks the page; caching, multiple servers, redundant links; scalability and reliability tradeoffs; DoS as a scale problem | 3A-NI-04, 3A-NI-05 | RFC 9111 HTTP Caching†; Understanding Denial-of-Service Attacks†; CS101 The Internet† |
| 12 | The Network Report | recommend security measures for the Commons (MFA, updates, backups, a guest network) and weigh usability against security; debate from several viewpoints; present the report | 3A-NI-06, 3A-NI-07, 3A-NI-08 | More than a Password (CISA)†; NIST SP 800-63B†; Cybersecurity Framework (NIST)†; CSTA 2017 PDF |

Facts rule: every fact a lesson states is a row in SOURCES.md, quoted from an opened page. A number not in a source stays out. Example values (a 6,000 km cable, a 12-packet page) are labeled as example values in the lesson.

## Stepped figures worth building (scripts/figures, D320 pattern)

These are lesson figures in `public/figures`, embedded with `figure(...)`. Every constant is cited in the figure's header comment, as in `signal-trip.mjs`. The figures use real units, and example values are labeled.

1. **`page-trip` (weeks 1, 5, 9, 11).** Step through DNS lookup, then the TCP handshake, the TLS handshake, the HTTP GET and the response, with a running clock in milliseconds. Each step's time = round trips × distance ÷ (2/3 × c).
   - c = 299,792,458 m/s (NIST CODATA). The 2/3 factor is from Stanford CS101.
   - The distances (a server 6,000 km away and a DNS resolver 30 km away) are example values.
   - The readout shows 30.0 ms one way for 6,000 km of fiber (6,000,000 m ÷ 199,861,639 m/s).
   - A "cached" toggle removes the DNS step (RFC 1034 caching).
2. **`cable-vs-satellite` (weeks 7 and 8).** The same request by fiber and by a geosynchronous satellite.
   - Geosynchronous altitude is about 36,000 km (NASA Earth Observatory).
   - Request up and down plus reply up and down is 4 × 36,000 km ÷ c = 480 ms. Fiber is about 60 ms round trip for the example 6,000 km.
   - Show the steps and let a slider move the satellite to the 20,200 km semi-synchronous height (NASA) to compare.
3. **`address-space` (week 3).** Count up the address bits: 2^32 = 4,294,967,296 IPv4 addresses (RFC 791, 32 bits) versus 2^128, about 3.4 × 10^38 for IPv6 (RFC 8200, 128 bits). Use a log-scale bar and stepped "add 8 bits" buttons.
4. **`reroute` (weeks 2, 6, 11).** A small mesh of routers. Step 1 sends packets, step 2 cuts a link, step 3 shows routers choosing another path, and step 4 shows hop counts. This is qualitative, with no invented timings.
5. **`tls-handshake` (week 9).** The message order of the TLS 1.3 handshake (RFC 8446), one message per step, with what each side knows after it.

Pair figures 1 and 2 with the Wednesday "How does it work?" figure series (README cadence) once the course is live.

## Safety and wellbeing notes

- **Never send students to scan, probe, test or log into any network or device, even "their own".** The security weeks use invented messages and invented Commons logs only. Add a `grownup` note in weeks 10 to 12 that says so.
- **Phishing examples:** invented senders only, no real brands, no real-looking login pages, and no links. Teach "verify through a known contact, not the message" (NIST, CISA).
- **Do not ask for passwords, home addresses, router details or school names.** Data entered in a lesson stays in the browser.
- Packet Lab materials are paper, string and sticky notes, with a `safety` callout for string or scissors where they are used.
- **Money rule:** no prices or ISP plans. The FCC speed guide is about Mbps only.
- **Violence-word rule:** say "attack" only in the security sense, never "weapon". Check the banned list in `rules.mjs`.

## Open questions for the builder

- **NASA Space Place "What Is a Satellite?"** was opened, but it is a kids' page. Use the NASA orbits catalog as the primary source. Add Space Place to `planned-sources.json` only if a lesson quotes it.
- **2.4 and 5 GHz Wi-Fi bands** have no source yet; only the 6 GHz FCC order was opened. Either name only 6 GHz, or open an FCC or NIST page for the other bands and add it.
- **Cellular (4G/5G) mechanics:** the FCC 5G page now redirects to a spectrum-policy page with no mechanism facts. Keep cellular to "radio to a tower, then fiber" unless a better government or university page is found and opened.
- **The CISA pages and both FCC pages** block scripted link checks (`url_status` says so). A human or browser re-check is advised before the build.
- **Week 1 history:** the Computer History Museum page is link only (all rights reserved). Paraphrase dates, and only ones it states.
