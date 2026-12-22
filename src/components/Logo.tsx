import './Logo.css'

type LogoMarkProps = {
  className?: string
  squareFill?: string
}

type LogoProps = {
  className?: string
  onClick?: () => void
}

/**
 * Origin / reach mark: a terracotta square (the root) with two quarter-arcs
 * radiating outward (the reach). See DESIGN.md.
 */
export function LogoMark({ className, squareFill = 'var(--terracotta)' }: LogoMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="26" width="12" height="12" fill={squareFill} />
      <path d="M8 14A18 18 0 0 1 26 32" stroke="currentColor" strokeWidth="3.2" />
      <path d="M8 4A28 28 0 0 1 36 32" stroke="currentColor" strokeWidth="3.2" />
    </svg>
  )
}

export function Logo({ className, onClick }: LogoProps) {
  return (
    <a
      className={['logo', className].filter(Boolean).join(' ')}
      href="#home"
      aria-label="GoBacolod home"
      onClick={onClick}
    >
      <LogoMark className="logo__mark" />
      <span className="logo__word" aria-hidden="true">
        GoBacolod
      </span>
    </a>
  )
}
