import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'

// Register once, at module scope. Every consumer imports from here so Vite
// never bundles two plugin registrations or two GSAP entry points.
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

// Touch browser chrome changes viewport height without a layout change. Keep
// pinned scenes from recalculating on every address-bar 100vh shift.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, useGSAP, ScrollTrigger, DrawSVGPlugin }
