import beehiveImage from '../assets/work/beehive-pos.jpg'
import schoolErpImage from '../assets/work/school-erp-login.jpg'

export type NavItem = {
  label: string
  href: string
}

export type Service = {
  code: string
  name: string
  description: string
  deliverables: string[]
  fit: string
}

export type Sector = {
  code: string
  shortLabel: string
  title: string
  description: string
  systems: string[]
}

export type ProcessStep = {
  number: string
  title: string
  description: string
  output: string
}

export type Principle = {
  title: string
  description: string
}

export type ProjectModule = {
  name: string
  role: string
}

export type Project = {
  id: string
  index: string
  title: string
  type: string
  description: string
  modules?: ProjectModule[]
  highlights: string[]
  tech: string[]
  liveUrl?: string
  liveLabel?: string
  sourceUrl?: string
  status?: string
  image: string
  imageAlt: string
  caption: string
}

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hello@gobacolod.com'
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://gobacolod.netlify.app/'

export const site = {
  name: 'GoBacolod',
  tagline: 'Local roots. Digital reach.',
  description:
    'GoBacolod is a software studio in Bacolod, Philippines. We design and build custom systems for businesses, schools, NGOs, and government offices.',
  url: siteUrl,
  email: contactEmail,
  github: 'https://github.com/Sa-gg',
  linkedin: 'https://www.linkedin.com/company/gobacolod/',
  facebook: 'https://www.facebook.com/profile.php?id=61597746277705',
  coordinates: {
    lat: '10.6765° N',
    lng: '122.9509° E',
  },
}

export const socialLinks = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Facebook', href: site.facebook },
  { label: 'GitHub', href: site.github },
]

export const navItems: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Our work', href: '#work' },
  { label: 'How we work', href: '#approach' },
  { label: 'About', href: '#about' },
]

export const fieldNotes = [
  'Local roots',
  'Digital reach',
  'Custom software',
  'Business systems',
  'Web apps',
  'School systems',
  'Records',
  'Automation',
  'Bacolod, Philippines',
]

export const services: Service[] = [
  {
    code: 'S.01',
    name: 'Custom software',
    description:
      "When a ready-made tool doesn't fit how you work, we build software around your process, from first screen to final report.",
    deliverables: [
      'Planning and system design',
      'Custom internal tools and dashboards',
      'Connections to your other systems',
      'Ongoing improvements and new features',
    ],
    fit: 'Your process is unique, changing, or too important for a workaround.',
  },
  {
    code: 'S.02',
    name: 'Business systems & ERP',
    description:
      "Bring sales, stock, purchasing, and branches into one connected system, replacing scattered spreadsheets and tools that don't talk to each other.",
    deliverables: [
      'Sales, inventory, and purchasing',
      'Point of sale (POS) and branch operations',
      'Staff roles and approvals',
      'Operations and management reports',
    ],
    fit: 'You manage stock, staff, sales, and reports across teams or branches.',
  },
  {
    code: 'S.03',
    name: 'Web apps & portals',
    description:
      'Fast, secure web apps for customers, partners, and staff, from public portals and booking to the internal tools that keep work moving.',
    deliverables: [
      'Customer, member, and staff portals',
      'Booking, ordering, and payments',
      'Apps that keep working offline',
      'Admin dashboards and controls',
    ],
    fit: 'You need a secure, reliable app people use every day.',
  },
  {
    code: 'S.04',
    name: 'School systems',
    description:
      'Software for the whole school year: admissions, enrollment, learning, grades, and records that stay accurate long after the term ends.',
    deliverables: [
      'Admissions and enrollment',
      'Learning management system (LMS)',
      'Student records and grades',
      'Teacher, student, and parent portals',
    ],
    fit: "You're a school, college, training center, or education group.",
  },
  {
    code: 'S.05',
    name: 'Records & document systems',
    description:
      'Turn paper forms, shared drives, and manual trackers into one searchable system, with clear ownership and reports leaders can trust.',
    deliverables: [
      'Document and records management',
      'Project, case, and beneficiary tracking',
      'Approvals and workflow tracking',
      'Reports and dashboards',
    ],
    fit: "You're an NGO, public office, or team that runs on accurate records.",
  },
  {
    code: 'S.06',
    name: 'Automation & integrations',
    description:
      'We connect the tools you already use and remove repetitive manual steps, starting with practical wins instead of a big overhaul.',
    deliverables: [
      'Workflow automation and notifications',
      'Connecting systems and moving data',
      'Modernizing older tools',
      'Practical roadmaps and tech advice',
    ],
    fit: 'You want less manual work and more from the tools you already have.',
  },
]

export const sectors: Sector[] = [
  {
    code: 'BIZ',
    shortLabel: 'Businesses',
    title: 'Businesses',
    description:
      "Growing companies need one place for sales, stock, people, and finances — not five tools that don't talk to each other.",
    systems: [
      'ERP and inventory systems',
      'POS and branch operations',
      'HR and staff portals',
      'Sales and field operations',
    ],
  },
  {
    code: 'EDU',
    shortLabel: 'Schools',
    title: 'Schools & universities',
    description:
      'Schools need systems that make admissions, enrollment, learning, records, and communication easier for staff, students, and families.',
    systems: [
      'Admissions and enrollment',
      'Learning management systems (LMS)',
      'Student records',
      'Parent and alumni portals',
    ],
  },
  {
    code: 'NGO',
    shortLabel: 'NGOs',
    title: 'NGOs & nonprofits',
    description:
      'Nonprofits need dependable tools for projects, beneficiaries, donors, and field reports — even when teams work across scattered sites.',
    systems: [
      'Beneficiary databases',
      'Project and grant tracking',
      'Donor and volunteer management',
      'Offline-ready field tools',
    ],
  },
  {
    code: 'GOV',
    shortLabel: 'Government',
    title: 'Government & public offices',
    description:
      'Government offices need secure systems for records, permits, requests, and work between departments.',
    systems: [
      'Online services portals',
      'Records and document tracking',
      'Permits and licensing',
      'Workflows between offices',
    ],
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We listen and learn how your work flows today: where things get stuck, and what a good result looks like.',
    output: 'A clear list of problems and priorities',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We turn that into a plan you can review: what will be built, what it will cost, and what happens first.',
    output: 'A written plan: scope, timeline, budget, and what happens first',
  },
  {
    number: '03',
    title: 'Design & Build',
    description:
      'We design the screens around the people who will use them, then build in short rounds you can review.',
    output: 'Working software to try as we go',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'We move your data, test with your team, and launch carefully. Training and plain-language guides are part of the handover.',
    output: 'A live system, training, and handover',
  },
  {
    number: '05',
    title: 'Support',
    description:
      'We stay close after launch with fixes, improvements, and advice as your organization changes.',
    output: 'Ongoing support and improvements',
  },
]

export const principles: Principle[] = [
  {
    title: 'Start with the work',
    description: 'We learn how your work really flows before we suggest features.',
  },
  {
    title: 'Design for real users',
    description:
      'A good system works for staff, students, customers, or citizens without a manual.',
  },
  {
    title: 'Stay useful after launch',
    description: 'We plan for training, maintenance, and change from day one.',
  },
]

export const projects: Project[] = [
  {
    id: 'school-erp',
    index: '01',
    title: 'School ERP Suite',
    type: 'Connected school operations for Philippine junior high schools',
    description:
      'One school system with four connected parts — enrollment, learning, timetables, and grades — for Philippine public junior high schools.',
    modules: [
      { name: 'EnrollPro', role: 'Enrollment, sectioning, learner records, and School Form 1' },
      { name: 'AIMS', role: 'Learning materials, AI-assisted quizzes, mastery locks, and interventions' },
      { name: 'ATLAS', role: 'Automated timetabling, faculty loading, and room allocation' },
      { name: 'SMART', role: 'Quarterly grades, attendance, and School Form 5' },
    ],
    highlights: [],
    tech: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    status:
      'Intended for rollout at Hinigaran National High School and Pulupandan National High School',
    image: schoolErpImage,
    imageAlt:
      'EnrollPro login screen for Hinigaran National High School listing the connected EnrollPro, AIMS, ATLAS, and SMART systems',
    caption: 'EnrollPro login screen',
  },
  {
    id: 'beehive',
    index: '02',
    title: 'Beehive',
    type: 'Restaurant POS & management system',
    description:
      'A restaurant system for point of sale, orders, inventory, staff roles, and sales reports. The live app works offline, so service keeps going when the connection drops.',
    highlights: [
      'Works offline — data stays on the device',
      'Point of sale, orders, and kitchen flow',
      'Inventory, staff roles, and sales reports',
    ],
    tech: ['React', 'TypeScript', 'IndexedDB', 'PostgreSQL'],
    liveUrl: 'https://beehive-pwa.netlify.app',
    liveLabel: 'Open live app',
    sourceUrl: 'https://github.com/Sa-gg/beehive-pwa',
    image: beehiveImage,
    imageAlt:
      'Beehive restaurant point-of-sale interface showing a product menu and order controls',
    caption: 'Beehive point-of-sale screen',
  },
]
