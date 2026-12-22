import type { ReactNode } from 'react'
import './ServiceSchematic.css'

/**
 * Bespoke blueprint plates for Services S.01–S.06.
 * Each plate is a hand-authored 340 × 270 orthogonal flow: ink blocks with
 * 1px frames, 1px paper-alpha connectors with 90° elbows, sage junction
 * dots at branch and merge points, directional ticks, and exactly one
 * orange-filled origin node. All labels come from the service copy.
 */

const VIEWBOX = '0 0 340 270'

type Direction = 'right' | 'down' | 'left' | 'up'

const arrowPaths: Record<Direction, string> = {
  right: 'M -7 -4.2 L 0 0 L -7 4.2',
  down: 'M -4.2 -7 L 0 0 L 4.2 -7',
  left: 'M 7 -4.2 L 0 0 L 7 4.2',
  up: 'M -4.2 7 L 0 0 L 4.2 7',
}

function Wire({ d }: { d: string }) {
  return <path className="ss-wire" d={d} />
}

function Arrow({ x, y, dir }: { x: number; y: number; dir: Direction }) {
  return (
    <path
      className="ss-wire ss-wire--arrow"
      d={arrowPaths[dir]}
      transform={`translate(${x} ${y})`}
    />
  )
}

function Junction({ x, y }: { x: number; y: number }) {
  return <circle className="ss-junction" cx={x} cy={y} r={3.2} />
}

function Rule({ d }: { d: string }) {
  return <path className="ss-rule" d={d} />
}

type NodeProps = {
  x: number
  y: number
  w: number
  h: number
  origin?: boolean
  children: ReactNode
}

function Node({ x, y, w, h, origin = false, children }: NodeProps) {
  return (
    <g className={origin ? 'ss-node ss-node--origin' : 'ss-node'}>
      <rect className="ss-node__box" x={x} y={y} width={w} height={h} rx={4} />
      {children}
    </g>
  )
}

type TextProps = {
  x: number
  y: number
  size?: number
  weight?: number
  anchor?: 'start' | 'middle' | 'end'
  children: ReactNode
}

function Code({ x, y, size = 12.5, children }: Omit<TextProps, 'weight' | 'anchor'>) {
  return (
    <text className="ss-code" x={x} y={y} fontSize={size} fontWeight={500}>
      {children}
    </text>
  )
}

function Label({ x, y, size = 15, weight = 560, anchor = 'start', children }: TextProps) {
  return (
    <text
      className="ss-label"
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

function Sub({ x, y, size = 12, weight = 460, anchor = 'start', children }: TextProps) {
  return (
    <text
      className="ss-sub"
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

function Tag({ x, y, size = 11.5, children }: Omit<TextProps, 'weight' | 'anchor'>) {
  return (
    <text className="ss-tag" x={x} y={y} fontSize={size} fontWeight={500} textAnchor="end">
      {children}
    </text>
  )
}

function Note({ x, y, size = 12, children }: Omit<TextProps, 'weight' | 'anchor'>) {
  return (
    <text className="ss-note" x={x} y={y} fontSize={size} fontWeight={460}>
      {children}
    </text>
  )
}

/* S.01 — Custom Software Development: build stack with an ongoing-development rail. */
function Plate01() {
  return (
    <>
      <Wire d="M 30 70 V 84" />
      <Arrow x={30} y={84} dir="down" />
      <Wire d="M 30 130 V 144" />
      <Arrow x={30} y={144} dir="down" />
      <Wire d="M 30 190 V 204" />
      <Arrow x={30} y={204} dir="down" />
      <Wire d="M 162 108 H 222" />
      <Wire d="M 162 168 H 222" />
      <Wire d="M 162 228 H 222 V 76" />
      <Arrow x={222} y={76} dir="up" />
      <Junction x={222} y={108} />
      <Junction x={222} y={168} />

      <Node x={12} y={12} w={150} h={58} origin>
        <Code x={24} y={27}>01</Code>
        <Label x={24} y={44} weight={630}>Discovery &amp;</Label>
        <Label x={24} y={60.5} weight={630}>architecture</Label>
      </Node>
      <Node x={12} y={86} w={150} h={44}>
        <Code x={24} y={101}>02</Code>
        <Label x={24} y={119}>Data model</Label>
      </Node>
      <Node x={12} y={146} w={150} h={44}>
        <Code x={24} y={161}>03</Code>
        <Label x={24} y={179}>Interface</Label>
      </Node>
      <Node x={12} y={206} w={150} h={44}>
        <Code x={24} y={221}>04</Code>
        <Label x={24} y={239}>Integrations</Label>
      </Node>
      <Node x={204} y={14} w={128} h={60}>
        <Code x={216} y={29}>05</Code>
        <Label x={216} y={46} size={14.5}>Ongoing</Label>
        <Label x={216} y={63} size={14.5}>development</Label>
      </Node>
    </>
  )
}

/* S.02 — Business Systems & ERP: three streams merge into one connected hub, then POS and reporting. */
function Plate02() {
  return (
    <>
      <Wire d="M 96 62 V 76" />
      <Wire d="M 188 62 V 88" />
      <Wire d="M 282 62 V 76" />
      <Wire d="M 96 76 H 282" />
      <Arrow x={188} y={88} dir="down" />
      <Junction x={188} y={76} />
      <Wire d="M 284 113 H 304 V 176" />
      <Arrow x={304} y={176} dir="down" />
      <Wire d="M 200 208 H 176" />
      <Arrow x={176} y={208} dir="left" />

      <Node x={10} y={20} w={320} h={42}>
        <Rule d="M 50 20 V 62" />
        <Rule d="M 142 20 V 62" />
        <Rule d="M 234 20 V 62" />
        <Code x={22} y={45.5}>01</Code>
        <Label x={96} y={46.5} size={14.5} anchor="middle">Sales</Label>
        <Label x={188} y={46.5} size={14.5} anchor="middle">Inventory</Label>
        <Label x={282} y={46.5} size={14.5} anchor="middle">Purchasing</Label>
      </Node>
      <Node x={92} y={90} w={192} h={46} origin>
        <Code x={104} y={105}>02</Code>
        <Label x={104} y={124} weight={630}>One connected system</Label>
      </Node>
      <Note x={104} y={154}>Role-based access &amp; approvals</Note>
      <Node x={200} y={178} w={132} h={60}>
        <Code x={212} y={193}>03</Code>
        <Label x={212} y={212} size={14.5}>POS &amp; branch</Label>
        <Label x={212} y={229} size={14.5}>operations</Label>
      </Node>
      <Node x={10} y={168} w={164} h={80}>
        <Code x={22} y={183}>04</Code>
        <Label x={22} y={201}>Operations &amp;</Label>
        <Label x={22} y={218}>management</Label>
        <Label x={22} y={235}>reporting</Label>
      </Node>
    </>
  )
}

/* S.03 — Web Applications & Platforms: audiences merge into the platform, flows follow, admin controls close. */
function Plate03() {
  return (
    <>
      <Wire d="M 104 42 H 118" />
      <Wire d="M 104 68 H 118" />
      <Wire d="M 104 94 H 118" />
      <Wire d="M 118 42 V 94" />
      <Wire d="M 118 68 H 170" />
      <Arrow x={170} y={68} dir="right" />
      <Junction x={118} y={68} />
      <Wire d="M 251 95 V 118" />
      <Arrow x={251} y={118} dir="down" />
      <Wire d="M 172 152 H 86 V 204" />
      <Arrow x={86} y={204} dir="down" />

      <Code x={14} y={26}>01</Code>
      <rect className="ss-tick" x={14} y={39.5} width={5} height={5} />
      <Label x={26} y={47}>Customers</Label>
      <rect className="ss-tick" x={14} y={65.5} width={5} height={5} />
      <Label x={26} y={73}>Partners</Label>
      <rect className="ss-tick" x={14} y={91.5} width={5} height={5} />
      <Label x={26} y={99}>Staff</Label>

      <Node x={172} y={41} w={158} h={54} origin>
        <Code x={184} y={57}>02</Code>
        <Label x={184} y={78} size={16.5} weight={630}>Portal or platform</Label>
      </Node>
      <Node x={172} y={120} w={158} h={64}>
        <Code x={184} y={136}>03</Code>
        <Label x={184} y={157}>Booking, ordering</Label>
        <Label x={184} y={174}>&amp; payment</Label>
      </Node>
      <Node x={10} y={206} w={152} h={48}>
        <Code x={22} y={222}>04</Code>
        <Label x={22} y={241} size={16}>Admin controls</Label>
      </Node>
    </>
  )
}

/* S.04 — Education Technology & LMS: a term spine with five alternating stations. */
function Plate04() {
  return (
    <>
      <Wire d="M 152 30 H 170 V 240 H 154" />
      <Wire d="M 170 80 H 186" />
      <Arrow x={186} y={80} dir="right" />
      <Wire d="M 170 130 H 154" />
      <Arrow x={154} y={130} dir="left" />
      <Wire d="M 170 186 H 186" />
      <Arrow x={186} y={186} dir="right" />
      <Arrow x={154} y={240} dir="left" />
      <Arrow x={170} y={55} dir="down" />
      <Arrow x={170} y={105} dir="down" />
      <Arrow x={170} y={158} dir="down" />
      <Arrow x={170} y={213} dir="down" />
      <Junction x={170} y={80} />
      <Junction x={170} y={130} />
      <Junction x={170} y={186} />

      <Node x={10} y={10} w={142} h={40}>
        <Code x={22} y={34.5}>01</Code>
        <Label x={44} y={35.5}>Admissions</Label>
      </Node>
      <Node x={188} y={60} w={142} h={40} origin>
        <Code x={200} y={84.5}>02</Code>
        <Label x={222} y={85.5} weight={630}>Enrollment</Label>
      </Node>
      <Node x={10} y={110} w={142} h={40}>
        <Code x={22} y={134.5}>03</Code>
        <Label x={44} y={135.5}>Learning</Label>
        <Tag x={140} y={134.5}>LMS</Tag>
      </Node>
      <Node x={188} y={156} w={142} h={60}>
        <Code x={200} y={171}>04</Code>
        <Label x={200} y={189}>Records, grades</Label>
        <Label x={200} y={206}>&amp; attendance</Label>
      </Node>
      <Node x={10} y={220} w={142} h={40}>
        <Code x={22} y={244.5}>05</Code>
        <Label x={44} y={245.5}>Portals</Label>
      </Node>
    </>
  )
}

/* S.05 — Information Management Systems: scattered sources merge into structured records, then approvals and reports. */
function Plate05() {
  return (
    <>
      <Wire d="M 122 54 H 136" />
      <Wire d="M 122 166 H 136" />
      <Wire d="M 136 54 V 166" />
      <Wire d="M 136 110 H 154" />
      <Arrow x={154} y={110} dir="right" />
      <Junction x={136} y={110} />
      <Wire d="M 232 150 V 176" />
      <Arrow x={232} y={176} dir="down" />
      <Wire d="M 186 206 H 168" />
      <Arrow x={168} y={206} dir="left" />

      <Node x={10} y={30} w={112} h={48}>
        <Code x={22} y={45}>01</Code>
        <Label x={22} y={63} size={14}>Paper forms</Label>
      </Node>
      <Node x={10} y={142} w={112} h={48}>
        <Code x={22} y={157}>02</Code>
        <Label x={22} y={175} size={14}>Shared drives</Label>
      </Node>
      <Node x={156} y={70} w={110} h={80} origin>
        <Code x={167} y={85}>03</Code>
        <Label x={167} y={103} weight={630}>Structured</Label>
        <Label x={167} y={120} weight={630}>records</Label>
        <Sub x={167} y={138}>clear ownership</Sub>
      </Node>
      <Node x={186} y={178} w={146} h={56}>
        <Code x={198} y={196}>04</Code>
        <Label x={198} y={217}>Approvals &amp; audit</Label>
      </Node>
      <Node x={10} y={174} w={156} h={64}>
        <Code x={22} y={190}>05</Code>
        <Label x={22} y={212} size={17} weight={620}>Reports</Label>
        <Sub x={22} y={229}>leaders can rely on</Sub>
      </Node>
    </>
  )
}

/* S.06 — Automation & Digital Solutions: tools and manual steps merge into integration, then climb to the roadmap. */
function Plate06() {
  return (
    <>
      <Wire d="M 130 161 H 144" />
      <Wire d="M 130 225 H 144" />
      <Wire d="M 144 161 V 225" />
      <Wire d="M 144 193 H 154" />
      <Arrow x={154} y={193} dir="right" />
      <Junction x={144} y={193} />
      <Wire d="M 276 162 V 146" />
      <Arrow x={276} y={146} dir="up" />
      <Wire d="M 276 80 V 64" />
      <Arrow x={276} y={64} dir="up" />

      <Node x={8} y={137} w={122} h={48}>
        <Code x={20} y={152}>01</Code>
        <Label x={20} y={170} size={14}>Existing tools</Label>
      </Node>
      <Node x={8} y={201} w={122} h={48}>
        <Code x={20} y={216}>02</Code>
        <Label x={20} y={234} size={14}>Manual steps</Label>
      </Node>
      <Node x={156} y={162} w={144} h={62} origin>
        <Code x={168} y={177}>03</Code>
        <Label x={168} y={195} size={16} weight={630}>Integration &amp;</Label>
        <Label x={168} y={212} size={16} weight={630}>migration</Label>
      </Node>
      <Node x={164} y={80} w={168} h={64}>
        <Code x={176} y={95}>04</Code>
        <Label x={176} y={116} size={14.5}>Automated workflow</Label>
        <Label x={176} y={133} size={14.5}>&amp; notifications</Label>
      </Node>
      <Node x={198} y={14} w={134} h={48}>
        <Code x={210} y={29}>05</Code>
        <Label x={210} y={48} size={16} weight={600}>Roadmap</Label>
      </Node>
    </>
  )
}

type Schematic = {
  label: string
  ariaLabel: string
  art: ReactNode
}

const schematics: Record<string, Schematic> = {
  'S.01': {
    label: 'Build flow',
    ariaLabel:
      'Custom software flow: Discovery and architecture, then Data model, Interface, and Integrations, with Ongoing development alongside them.',
    art: <Plate01 />,
  },
  'S.02': {
    label: 'Operations flow',
    ariaLabel:
      'Business systems flow: Sales, Inventory, and Purchasing feed One connected system with role-based access and approvals, then POS and branch operations, then Operations and management reporting.',
    art: <Plate02 />,
  },
  'S.03': {
    label: 'Platform flow',
    ariaLabel:
      'Web platform flow: Customers, Partners, and Staff enter a Portal or platform, then Booking, ordering, and payment, ending at Admin controls.',
    art: <Plate03 />,
  },
  'S.04': {
    label: 'Academic cycle',
    ariaLabel:
      'Education technology flow: Admissions, Enrollment, Learning with an LMS, Records, grades and attendance, and Portals.',
    art: <Plate04 />,
  },
  'S.05': {
    label: 'Records flow',
    ariaLabel:
      'Information management flow: Paper forms and Shared drives merge into Structured records with clear ownership, then Approvals and audit, then Reports that leaders can rely on.',
    art: <Plate05 />,
  },
  'S.06': {
    label: 'Roadmap flow',
    ariaLabel:
      'Automation flow: Existing tools and manual steps merge through Integration and migration, then Automated workflow and notifications, then Roadmap.',
    art: <Plate06 />,
  },
}

type ServiceSchematicProps = {
  code: string
}

export function ServiceSchematic({ code }: ServiceSchematicProps) {
  const schematic = schematics[code] ?? schematics['S.01']

  return (
    <figure className="service-schematic" role="img" aria-label={schematic.ariaLabel}>
      <div className="service-schematic__head" aria-hidden="true">
        <span>Fig. {code}</span>
        <span>{schematic.label}</span>
      </div>

      <svg
        className="service-schematic__svg"
        viewBox={VIEWBOX}
        aria-hidden="true"
        focusable="false"
      >
        {schematic.art}
      </svg>

      <div className="service-schematic__legend" aria-hidden="true">
        <span className="service-schematic__key">
          <span className="service-schematic__key-mark service-schematic__key-mark--origin" />
          Origin
        </span>
        <span className="service-schematic__key">
          <span className="service-schematic__key-mark service-schematic__key-mark--junction" />
          Junction
        </span>
      </div>
    </figure>
  )
}
