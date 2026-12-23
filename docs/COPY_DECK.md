# GoBacolod — Business-Owner Copy Deck (approved direction, 2026-12-23)

**Audience:** business owners and decision-makers at businesses, schools, NGOs, and government offices. Plain, short, concrete, outcome-led. No cartography/design jargon ("datum", "survey sheet", "transect", "plates", "folio", "docket", "atlas") and no internal drawing-set codes in visible or assistive reading order.

**Non-negotiables**
- Keep "**Technology built around the way you work.**" as the hero headline (owner confirmed).
- One primary CTA everywhere: **Discuss a project** → `#contact`. Secondary hero CTA: **Explore our services** → `#services`.
- School ERP status stays verbatim: **"Intended for rollout at Hinigaran National High School and Pulupandan National High School"** — never live/deployed/soon, no launch dates, never label the project "Live". Keep the Status sentence adjacent to the screenshot.
- Beehive keeps `Open live app` + `View source`; the offline claim applies only to the live app. No invented clients, metrics, testimonials, response times, or extra projects.
- `hello@gobacolod.com` is a configurable placeholder.
- Sentence case for headings and names; no all-caps labels except short mono technical annotations.
- Decorative annotations (station codes, crop marks, ghost numerals, indices, plate labels, rulers) are `aria-hidden="true"` or CSS pseudo-elements. No `DWG S.0x / 06`, `FIG. S.0x`, `Origin/Junction`, `GB–W–01`, `GB–A / 01`, `GB–C–01`, `Sheet GB–01 / Rev. 2026`, `Survey sheet`, `Locator — not for navigation`, `Service / S.0x` in reading order. Keep coordinates only on hero map callout + footer (twice total).

## Header / mobile menu
- Nav: **Services** · **Industries** · **Our work** · **How we work** · **About** (anchor `#approach` remains for "How we work").
- CTA: **Discuss a project** → `#contact` (not "Start a project").
- Skip link: `Skip to content`.

## Hero
- Meta / map label: `Bacolod, Philippines` (live local clock removed from hero).
- Coordinates (mono): `10.6765° N, 122.9509° E`.
- H1 (4 lines, keep line structure/indents):
  `Technology` / `built around` / `the way` / `you work.`
- Subhead: `GoBacolod is a software studio in Bacolod, Philippines. We design and build custom systems for businesses, schools, NGOs, and government offices.`
- CTAs: **Discuss a project** (primary → `#contact`) · **Explore our services** (outline → `#services`).
- Desktop scroll hint (fades after first scroll, hidden on touch): `Scroll to see what we build`.
- Map labels: `Negros Island` · `Bacolod` · `Philippines`; optional `Kanlaon` triangle (no elevation figure needed).
- Map accessible name: `Map of Negros Island in the Philippines, with a pin on Bacolod, where GoBacolod is based.`
- Final pinned frame: real DOM tagline `Local roots. Digital reach.` (visible as static caption/list under reduced motion/touch too — not motion-only).
- No blocking preloader. If a first-visit "proof" wipe is ever used, ≤1.2s, skippable, once per session, skipped under reduced motion — default: none.

## Services (pinned "six sheets")
- Section label (small, optional): `Services`.
- H2: **What we can build for you.**
- Intro: `Six kinds of systems. Most projects start with one — or a mix. If you're not sure which fits, tell us what's slowing you down.`
- Progress cue (aria-hidden visual): `1 of 6`.
- Tabs / sheet names (sentence case):
  1. **Custom software**
  2. **Business systems & ERP**
  3. **Web apps & portals**
  4. **School systems**
  5. **Records & document systems**
  6. **Automation & integrations**
- Sheet labels: **What you get** · **Good fit if** (label + sentence below). CTA on stage: **Discuss a project**. Scroll hint (desktop, gone after first change): `Scroll to see all six`. Mobile hint: `Tap a service to see details`.
- Figure caption: omit `FIG.` code/legend text from reading order; schematic `<figure role="img" aria-label="…">` carries one short sentence per sheet.

| # | Name | Description | What you get | Good fit if… |
|---|---|---|---|---|
| 1 | Custom software | When a ready-made tool doesn't fit how you work, we build software around your process, from first screen to final report. | Planning and system design · Custom internal tools and dashboards · Connections to your other systems · Ongoing improvements and new features | Your process is unique, changing, or too important for a workaround. |
| 2 | Business systems & ERP | Bring sales, stock, purchasing, and branches into one connected system, replacing scattered spreadsheets and tools that don't talk to each other. | Sales, inventory, and purchasing · Point of sale (POS) and branch operations · Staff roles and approvals · Operations and management reports | You manage stock, staff, sales, and reports across teams or branches. |
| 3 | Web apps & portals | Fast, secure web apps for customers, partners, and staff, from public portals and booking to the internal tools that keep work moving. | Customer, member, and staff portals · Booking, ordering, and payments · Apps that keep working offline · Admin dashboards and controls | You need a secure, reliable app people use every day. |
| 4 | School systems | Software for the whole school year: admissions, enrollment, learning, grades, and records that stay accurate long after the term ends. | Admissions and enrollment · Learning management system (LMS) · Student records and grades · Teacher, student, and parent portals | You're a school, college, training center, or education group. |
| 5 | Records & document systems | Turn paper forms, shared drives, and manual trackers into one searchable system, with clear ownership and reports leaders can trust. | Document and records management · Project, case, and beneficiary tracking · Approvals and workflow tracking · Reports and dashboards | You're an NGO, public office, or team that runs on accurate records. |
| 6 | Automation & integrations | We connect the tools you already use and remove repetitive manual steps, starting with practical wins instead of a big overhaul. | Workflow automation and notifications · Connecting systems and moving data · Modernizing older tools · Practical roadmaps and tech advice | You want less manual work and more from the tools you already have. |

- Optional proof links on sheets (only where factual): S.02 → `See Beehive in our work` (`#work`); S.04 → `See the School ERP Suite in our work` (`#work`).
- Schematic labels: short factual phrases from the copy above; the visible figure caption/legend is omitted (decorative). Each figure keeps one accessible summary.

## Field-note ribbon (decorative, aria-hidden)
`Local roots` · `Digital reach` · `Custom software` · `Business systems` · `Web apps` · `School systems` · `Records` · `Automation` · `Bacolod, Philippines`

## Industries (pinned "Sector Transect")
- H2: **Who we build for.**
- Intro: `Businesses, schools, NGOs, and government offices all run on the same basics: records, requests, schedules, and reports.`
- Progress cue (aria-hidden): `1 of 4`. Rail buttons: **Businesses** · **Schools** · **NGOs** · **Government**. Systems label: **Typical systems**. CTA on stage: **Discuss a project**. Desktop hint: `Scroll to see all four`; mobile hint if tabs: `Tap a sector to see details`.
- Station codes `ST. 01–04`, ruler ticks, sector codes are decorative/`aria-hidden`.

| Sector | Title | Description | Typical systems | Optional proof link |
|---|---|---|---|---|
| Businesses | Businesses | Growing companies need one place for sales, stock, people, and finances — not five tools that don't talk to each other. | ERP and inventory systems · POS and branch operations · HR and staff portals · Sales and field operations | See Beehive, a restaurant system → `#work` |
| Schools | Schools & universities | Schools need systems that make admissions, enrollment, learning, records, and communication easier for staff, students, and families. | Admissions and enrollment · Learning management systems (LMS) · Student records · Parent and alumni portals | See the School ERP Suite → `#work` |
| NGOs | NGOs & nonprofits | Nonprofits need dependable tools for projects, beneficiaries, donors, and field reports — even when teams work across scattered sites. | Beneficiary databases · Project and grant tracking · Donor and volunteer management · Offline-ready field tools | — |
| Government | Government & public offices | Government offices need secure systems for records, permits, requests, and work between departments. | Online services portals · Records and document tracking · Permits and licensing · Workflows between offices | — |

## Our work (pinned "Flat File")
- H2: **Our work.**
- Intro: `Two systems we designed and built — one for public junior high schools, one for restaurants.`
- Progress cue: `1 of 2` / `2 of 2`; desktop hint: `Scroll for the next project`. CTA: **Discuss a project**.

**School ERP Suite (panel 1)**
- Kicker: `For schools`; H3: **School ERP Suite**; type: `Connected school operations for Philippine junior high schools`.
- Description: `One school system with four connected parts — enrollment, learning, timetables, and grades — for Philippine public junior high schools.`
- Label above modules: `What's inside`; rows: EnrollPro — Enrollment, sectioning, learner records, and School Form 1 · AIMS — Learning materials, AI-assisted quizzes, mastery locks, and interventions · ATLAS — Automated timetables, faculty loading, and room allocation · SMART — Quarterly grades, attendance, and School Form 5.
- Status block: label `Status`; **Intended for rollout at Hinigaran National High School and Pulupandan National High School** (verbatim).
- `Built with`: React, TypeScript, Express, Prisma, PostgreSQL. Caption: `EnrollPro login screen`. Alt unchanged.
- Annotation labels (decorative, `aria-hidden`, outside reading order): EnrollPro card → `Enrollment & records`; AIMS card → `Learning & quizzes`; ATLAS card → `Timetables & loading`; SMART card → `Grades & attendance`.

**Beehive (panel 2)**
- Kicker: `For restaurants`; H3: **Beehive**; type: `Restaurant POS & management system`.
- Description: `A restaurant system for point of sale, orders, inventory, staff roles, and sales reports. The live app works offline, so service keeps going when the connection drops.`
- Highlights: `Works offline — data stays on the device` · `Point of sale, orders, and kitchen flow` · `Inventory, staff roles, and sales reports`.
- `Built with`: React, TypeScript, IndexedDB, PostgreSQL. Links: `Open live app` (external icon + new-tab hidden text) · `View source`. Caption: `Beehive point-of-sale screen`. Alt unchanged.
- Decorative annotation labels for visible screenshot areas only (if callouts used): POS menu → `Point of sale`; order panel → `Orders`; sidebar → `Inventory & reports`. Do not annotate offline/PWA (not visible in the screenshot).

## How we work (pinned "Traverse"; anchor `#approach`)
- H2: **How we work.** Intro: `From first conversation to launch and support: five clear steps, what happens at each, and what you get.`
- Progress cue: `Step 1 of 5`. Output label: **You leave with**. CTA: **Discuss a project**. Desktop hint: `Scroll through the five steps`.

| # | Step | Description | You leave with |
|---|---|---|---|
| 1 | Understand | We listen and learn how your work flows today: where things get stuck, and what a good result looks like. | A clear list of problems and priorities |
| 2 | Plan | We turn that into a plan you can review: what will be built, what it will cost, and what happens first. | A written plan: scope, timeline, budget, and what happens first |
| 3 | Design & Build | We design the screens around the people who will use them, then build in short rounds you can review. | Working software to try as we go |
| 4 | Deploy | We move your data, test with your team, and launch carefully. Training and plain-language guides are part of the handover. | A live system, training, and handover |
| 5 | Support | We stay close after launch with fixes, improvements, and advice as your organization changes. | Ongoing support and improvements |

## About (static with one-shot reveals / poster draw)
- H2: `Local roots.` / `Digital reach.` (two lines).
- Statement H3: `Technology should solve real problems.`
- Paragraph 1: `GoBacolod is a software studio based in Bacolod, Philippines. Every organization works a little differently: how students enroll, how stock moves, how projects get approved. We build software around how your team actually works, not the other way around.`
- Paragraph 2: `Our name says it: rooted here, useful anywhere. Whether you're nearby or in another region, the goal is the same — software that makes your organization easier to run.`
- Principles: **Start with the work** — We learn how your work really flows before we suggest features. · **Design for real users** — A good system works for staff, students, customers, or citizens without a manual. · **Stay useful after launch** — We plan for training, maintenance, and change from day one.
- Poster: `Bacolod, Philippines` caption; map labels `Negros Island`, `Bacolod`, `Philippines`; decorative plate label/ticks/registration target hidden. Poster accessible name: `GoBacolod logo beside a map of Negros Island in the Philippines, with Bacolod marked.`
- CTA link: **Discuss a project** → `#contact`.

## Contact (static + one-shot entrance)
- H2: **Let's talk about your project.**
- Lead: `Tell us what you need built, or what isn't working. A short message is enough to start.`
- Label `Email`; direct email link `hello@gobacolod.com`; social label `Find us online` (LinkedIn, Facebook, GitHub with external icon + new-tab hidden text).
- Helper label: `A useful first message`; helper text: `What's slowing things down, who it affects, and what you've already tried.`
- Brief panel strip: `Project details` · `* Required` (remove `GB–C–01`; field indices `01–05` decorative `aria-hidden` or removed).
- Form title H3: `Tell us what you're working on.`
- Fields: `Full name *` (placeholder `Your name`) · `Organization (optional)` (placeholder `Company, school, or NGO` — shortened from the earlier wording so it never truncates in the field at any width) · `Email *` (placeholder `you@organization.org`) · `What do you need help with? *` (default `Choose a starting point`; options: `Custom software`, `Business systems or ERP`, `Web apps & portals`, `School systems or LMS`, `Records or document systems`, `Automation or integrations`, `Not sure yet`) · `What are you trying to solve? *` (placeholder `What's slowing you down, or what do you need built?`).
- Submit button (mailto-only): **Open email app to send** (with external icon). Note: `We'll fill in your message so you can review and send it from your email app. Nothing is sent or stored on this website.`
- Status message: `Your email app should now open with your details filled in. If nothing happens, email hello@gobacolod.com directly.`

## Footer
- Tagline: `Local roots. Digital reach.`
- Blurb: `Custom software, business systems, web apps, and school systems for organizations in Bacolod and across the Philippines.`
- Coordinates line: `Bacolod, Philippines · 10.6765° N, 122.9509° E` (from `site.coordinates`).
- Columns: **Explore** (Services, Industries, Our work, How we work, About, Contact) · **Services** (the six renamed services) · **Connect** (email + socials).
- Remove visible/AT `Sheet GB–01 / Rev. 2026` title-block cell, `GB–01` codes, and duplicate coordinates; keep a simplified footer (title block may remain decorative `aria-hidden` or be removed). Bottom row: `© {year} GoBacolod. All rights reserved.` · `Bacolod, Philippines` · `Back to top`.

## Metadata to sync (Phase 5)
`index.html` title/description/OG/Twitter/JSON-LD/noscript, `public/og-image.png` + `og:image:alt`, `README.md`, `docs/*`, `SESSION.handoff.md`.
