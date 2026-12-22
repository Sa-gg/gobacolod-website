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
    'GoBacolod designs and builds custom software, web applications, and digital systems for businesses, schools, NGOs, and public institutions. Based in Bacolod, Philippines.',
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
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
]

export const fieldNotes = [
  'Local roots',
  'Digital reach',
  'School systems',
  'Business systems',
  'Web platforms',
  'Automation',
  'Bacolod, Philippines',
]

export const services: Service[] = [
  {
    code: 'S.01',
    name: 'Custom Software Development',
    description:
      'When an off-the-shelf tool does not fit the way you work, we design and build software around your actual processes. From the data model and interface to the integrations that connect it all, every part is shaped for the job.',
    deliverables: [
      'Discovery and system architecture',
      'Custom internal tools and dashboards',
      'API and system integrations',
      'Ongoing product development',
    ],
    fit: 'Organizations with a process that is unique, changing, or too important for a workaround.',
  },
  {
    code: 'S.02',
    name: 'Business Systems & ERP',
    description:
      'Bring the records that run your organization into one connected system. We replace scattered spreadsheets and disconnected tools with software that reflects how teams actually work.',
    deliverables: [
      'Sales, inventory, and purchasing',
      'POS and branch operations',
      'Role-based access and approvals',
      'Operations and management reporting',
    ],
    fit: 'Growing businesses managing stock, people, sales, and reporting across teams or branches.',
  },
  {
    code: 'S.03',
    name: 'Web Applications & Platforms',
    description:
      'We build fast, dependable web applications for customers, partners, and staff — from public portals and booking platforms to the internal tools that keep daily work moving.',
    deliverables: [
      'Customer, member, and staff portals',
      'Booking, ordering, and payment flows',
      'Progressive web apps that work offline',
      'Administrative dashboards and controls',
    ],
    fit: 'Organizations that need a secure, responsive product people rely on every day.',
  },
  {
    code: 'S.04',
    name: 'Education Technology & LMS',
    description:
      'Software for the full academic cycle: reaching prospective students, enrolling them, supporting teaching, and keeping records accurate long after the term ends.',
    deliverables: [
      'Admissions and enrollment',
      'Learning management systems',
      'Student records and grading',
      'Teacher, student, and parent portals',
    ],
    fit: 'Schools, colleges, training centers, and education groups.',
  },
  {
    code: 'S.05',
    name: 'Information Management Systems',
    description:
      'Turn paper forms, shared drives, and manual trackers into a structured, searchable system with clear ownership, audit trails, and reports leaders can rely on.',
    deliverables: [
      'Document and records management',
      'Project, case, and beneficiary tracking',
      'Approval and workflow tracking',
      'Reporting and data visualization',
    ],
    fit: 'NGOs, public institutions, and teams whose work depends on accurate, accountable records.',
  },
  {
    code: 'S.06',
    name: 'Automation & Digital Solutions',
    description:
      'We connect the tools you already use, remove repetitive manual steps, and help you plan a digital transformation that starts with practical wins rather than a big-bang overhaul.',
    deliverables: [
      'Workflow automation and notifications',
      'System integration and data migration',
      'Legacy process modernization',
      'Digital roadmaps and technology advising',
    ],
    fit: 'Organizations ready to reduce manual work and get more from the systems they already have.',
  },
]

export const sectors: Sector[] = [
  {
    code: 'BIZ',
    shortLabel: 'Business',
    title: 'Businesses & enterprises',
    description:
      'Growing companies need one source of truth for sales, stock, people, and finances, without stitching together five tools that do not talk to each other.',
    systems: [
      'ERP and inventory systems',
      'POS and branch operations',
      'HR and staff portals',
      'Sales and field operations',
    ],
  },
  {
    code: 'EDU',
    shortLabel: 'Education',
    title: 'Schools & universities',
    description:
      'Academic teams need systems that make enrollment, teaching, records, and communication easier for staff, students, and families.',
    systems: [
      'Admissions and enrollment',
      'Learning management systems',
      'Student information systems',
      'Parent and alumni portals',
    ],
  },
  {
    code: 'NGO',
    shortLabel: 'Nonprofits',
    title: 'NGOs & nonprofits',
    description:
      'Nonprofits need dependable tools for projects, beneficiaries, donors, and field reporting, even when teams work across scattered sites.',
    systems: [
      'Beneficiary databases',
      'Project and grant tracking',
      'Donor and volunteer management',
      'Offline-ready field tools',
    ],
  },
  {
    code: 'GOV',
    shortLabel: 'Public sector',
    title: 'Government & public institutions',
    description:
      'Public institutions need secure, transparent systems that bring services, records, and inter-office workflows into one accountable process.',
    systems: [
      'E-services portals',
      'Records and document tracking',
      'Permits and licensing',
      'Inter-office workflow systems',
    ],
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We listen first. We map how work moves through your organization, where information gets stuck, and what a good outcome looks like for your team.',
    output: 'Problem map & priorities',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We turn that into a clear scope, system architecture, timeline, and budget. You know what will be built, what it will cost, and what happens first.',
    output: 'Scope, architecture & roadmap',
  },
  {
    number: '03',
    title: 'Design & Build',
    description:
      'We design the interface around real users, then build in short, reviewable increments. You see working software early and can steer as we go.',
    output: 'Working software in reviews',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'We migrate data, test with your team, and launch carefully. Training and plain-language documentation are part of the handover.',
    output: 'Live system & handover',
  },
  {
    number: '05',
    title: 'Support',
    description:
      'We stay close after launch with fixes, improvements, and advice as your organization changes. The system should keep earning its place.',
    output: 'Ongoing support & improvements',
  },
]

export const principles: Principle[] = [
  {
    title: 'Start with the work',
    description:
      'We learn how decisions, handovers, and records actually move before we propose a feature.',
  },
  {
    title: 'Design for real users',
    description:
      'A system only works when staff, students, customers, or citizens can use it without a manual.',
  },
  {
    title: 'Stay useful after launch',
    description:
      'We plan for training, maintenance, and change from day one, not as an afterthought.',
  },
]

export const projects: Project[] = [
  {
    id: 'school-erp',
    index: '01',
    title: 'School ERP Suite',
    type: 'Connected school operations for Philippine junior high schools',
    description:
      'A four-part school ERP suite for Philippine public junior high schools — bringing enrollment, sectioning, learning, remediation, timetabling, and official class records into one connected ecosystem.',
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
    caption: 'ENROLLPRO LOGIN / CONNECTED SCHOOL SYSTEMS',
  },
  {
    id: 'beehive',
    index: '02',
    title: 'Beehive',
    type: 'Restaurant POS & management system',
    description:
      'A complete restaurant operations system covering point of sale, orders, inventory, staff roles, and sales reporting. Its offline-first PWA edition keeps working data on the device, so a café or restaurant can keep serving when the connection drops.',
    highlights: [
      'Offline-first PWA with on-device data',
      'POS, orders, and kitchen flow',
      'Inventory, staff roles, and sales reports',
    ],
    tech: ['React', 'TypeScript', 'IndexedDB', 'PostgreSQL'],
    liveUrl: 'https://beehive-pwa.netlify.app',
    liveLabel: 'Open live app',
    sourceUrl: 'https://github.com/Sa-gg/beehive-pwa',
    image: beehiveImage,
    imageAlt:
      'Beehive restaurant point-of-sale interface showing a product menu and order controls',
    caption: 'BEEHIVE / RESTAURANT POS INTERFACE',
  },
]

export const featuredProject = projects[0]
export const secondaryProjects = projects.slice(1)
