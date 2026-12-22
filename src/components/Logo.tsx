import markLightImg from '../assets/brand/gobacolod-mark-light.png'
import markImg from '../assets/brand/gobacolod-mark.png'
import wordmarkLightImg from '../assets/brand/gobacolod-wordmark-light.png'
import wordmarkImg from '../assets/brand/gobacolod-wordmark.png'
import './Logo.css'

type LogoProps = {
  className?: string
  onClick?: () => void
  tone?: 'default' | 'light'
}

/**
 * GoBacolod logo lockup. Uses the supplied brand artwork, processed to
 * transparent PNGs (and a light-wordmark variant for the ink footer).
 */
export function Logo({ className, onClick, tone = 'default' }: LogoProps) {
  const isLight = tone === 'light'

  return (
    <a
      className={['logo', className].filter(Boolean).join(' ')}
      href="#home"
      aria-label="GoBacolod home"
      onClick={onClick}
    >
      <img
        className="logo__mark"
        src={isLight ? markLightImg : markImg}
        alt=""
        width={186}
        height={240}
        draggable={false}
      />
      <img
        className="logo__wordmark"
        src={isLight ? wordmarkLightImg : wordmarkImg}
        alt=""
        width={409}
        height={65}
        draggable={false}
      />
    </a>
  )
}
