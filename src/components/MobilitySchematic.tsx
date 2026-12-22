export function MobilitySchematic() {
  return (
    <svg
      className="mobility-schematic"
      viewBox="0 0 640 400"
      role="img"
      aria-labelledby="mobility-schematic-title mobility-schematic-desc"
    >
      <title id="mobility-schematic-title">GoBacolod route concept schematic</title>
      <desc id="mobility-schematic-desc">
        A schematic map illustration on a sage grid. Three jeepney routes connect SM City Bacolod,
        the public plaza, Capitol Park, and Lacson Street, with a caption for event-aware route
        guidance.
      </desc>

      <defs>
        <pattern id="mobility-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M32 0H0V32"
            fill="none"
            stroke="#171A1C"
            strokeOpacity="0.13"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="#A8B6A1" />
      <rect width="640" height="400" fill="url(#mobility-grid)" />

      {/* Base city grid: paper roads with a dashed centre line */}
      <g fill="none" stroke="#F5F3EE" strokeLinecap="round" strokeOpacity="0.55">
        <path d="M-20 108 L660 78" strokeWidth="16" />
        <path d="M154 -20 L244 420" strokeWidth="14" />
        <path d="M462 -20 L420 420" strokeWidth="14" />
        <path d="M-20 302 Q250 262 660 306" strokeWidth="14" />
        <path d="M-20 214 L660 202" strokeWidth="8" />
      </g>
      <g
        fill="none"
        stroke="#3F5243"
        strokeDasharray="4 9"
        strokeOpacity="0.38"
        strokeWidth="1.5"
      >
        <path d="M-20 108 L660 78" />
        <path d="M154 -20 L244 420" />
        <path d="M462 -20 L420 420" />
        <path d="M-20 302 Q250 262 660 306" />
      </g>

      {/* Route 2: dotted secondary route */}
      <path
        className="mobility-svg__route-dotted"
        d="M86 382 V312 L188 258 H262 L310 206 H392 L438 150 H552"
      />

      {/* Route 1: ink cross-town route */}
      <path
        d="M40 166 H132 L204 116 H326 L382 170 H458 L520 108 H600"
        fill="none"
        stroke="#171A1C"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4.5"
      />

      {/* Primary terracotta route with an ink keyline for contrast */}
      <path
        d="M72 326 H166 L236 282 H300 L356 222 H434 L486 168 H576"
        fill="none"
        stroke="#171A1C"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="10"
      />
      <path
        d="M72 326 H166 L236 282 H300 L356 222 H434 L486 168 H576"
        fill="none"
        stroke="#E76B3C"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5.5"
      />

      {/* Stops */}
      <g stroke="#171A1C" strokeWidth="2">
        <circle cx="236" cy="282" r="5" fill="#F5F3EE" />
        <circle cx="434" cy="222" r="5" fill="#F5F3EE" />
        <circle cx="520" cy="108" r="4.5" fill="#F5F3EE" />
        <circle cx="300" cy="206" r="4" fill="#F5F3EE" />
      </g>
      <g fill="#E76B3C" stroke="#171A1C" strokeWidth="1.5">
        <rect x="66" y="320" width="12" height="12" />
        <rect x="570" y="162" width="12" height="12" />
      </g>

      {/* Landmark label: SM City Bacolod */}
      <path d="M72 334 V348" stroke="#171A1C" strokeWidth="1.2" />
      <g>
        <rect
          x="22"
          y="348"
          width="130"
          height="26"
          rx="3"
          fill="#F5F3EE"
          stroke="#171A1C"
          strokeOpacity="0.35"
        />
        <text className="mobility-svg__mono" x="34" y="365" fontSize="10" letterSpacing="0.6">
          SM CITY BACOLOD
        </text>
      </g>

      {/* Landmark label: Public Plaza */}
      <path d="M236 288 V298" stroke="#171A1C" strokeWidth="1.2" />
      <g>
        <rect
          x="180"
          y="298"
          width="116"
          height="26"
          rx="3"
          fill="#F5F3EE"
          stroke="#171A1C"
          strokeOpacity="0.35"
        />
        <text className="mobility-svg__mono" x="192" y="315" fontSize="10" letterSpacing="0.6">
          PUBLIC PLAZA
        </text>
      </g>

      {/* Landmark label: Capitol Park */}
      <path d="M434 229 V239" stroke="#171A1C" strokeWidth="1.2" />
      <g>
        <rect
          x="380"
          y="239"
          width="112"
          height="26"
          rx="3"
          fill="#F5F3EE"
          stroke="#171A1C"
          strokeOpacity="0.35"
        />
        <text className="mobility-svg__mono" x="392" y="256" fontSize="10" letterSpacing="0.6">
          CAPITOL PARK
        </text>
      </g>

      {/* Landmark label: Lacson Street */}
      <path d="M576 176 V188" stroke="#171A1C" strokeWidth="1.2" />
      <g>
        <rect
          x="508"
          y="188"
          width="108"
          height="26"
          rx="3"
          fill="#F5F3EE"
          stroke="#171A1C"
          strokeOpacity="0.35"
        />
        <text className="mobility-svg__mono" x="520" y="205" fontSize="10" letterSpacing="0.6">
          LACSON STREET
        </text>
      </g>

      {/* Route concept card */}
      <g transform="translate(24 24)">
        <rect width="320" height="80" rx="4" fill="#171A1C" />
        <text
          className="mobility-svg__mono"
          x="16"
          y="23"
          fill="#E76B3C"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="1.1"
        >
          ROUTE CONCEPT / 01
        </text>
        <text
          className="mobility-svg__display"
          x="16"
          y="47"
          fill="#F5F3EE"
          fontSize="16.5"
          letterSpacing="-0.3"
        >
          SM City Bacolod → Lacson Street
        </text>
        <text
          className="mobility-svg__mono"
          x="16"
          y="66"
          fill="#B8B9B4"
          fontSize="10.5"
          letterSpacing="0.3"
        >
          Event-aware route guidance
        </text>
      </g>

      {/* Coordinates */}
      <text
        className="mobility-svg__mono"
        x="616"
        y="46"
        textAnchor="end"
        fontSize="10"
        fill="#171A1C"
        letterSpacing="0.8"
      >
        10.6765° N / 122.9509° E
      </text>

      {/* City tag */}
      <g transform="translate(498 350)">
        <rect
          width="118"
          height="26"
          rx="3"
          fill="#F5F3EE"
          stroke="#171A1C"
          strokeOpacity="0.35"
        />
        <text
          className="mobility-svg__mono"
          x="59"
          y="17"
          textAnchor="middle"
          fontSize="9.5"
          fill="#171A1C"
          letterSpacing="1.1"
        >
          BACOLOD CITY
        </text>
      </g>
    </svg>
  )
}
