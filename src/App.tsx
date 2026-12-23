import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { FieldNoteRibbon } from './components/FieldNoteRibbon'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Industries } from './components/Industries'
import { Services } from './components/Services'
import { Work } from './components/Work'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <FieldNoteRibbon />
        <Industries />
        <Work />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
