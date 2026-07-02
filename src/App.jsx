import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ThemeProvider } from './ThemeContext'
import { ModeProvider, useMode } from './ModeContext'

// Professional mode imports
import ProHero from './components/pro/ProHero'
import ProAbout from './components/pro/ProAbout'
import ProSkills from './components/pro/ProSkills'
import ProProjects from './components/pro/ProProjects'
import ProContact from './components/pro/ProContact'
import ProFooter from './components/pro/ProFooter'
import ProNavbar from './components/pro/ProNavbar'

function AppInner() {
  const { mode } = useMode()
  const isPro = mode === 'professional'

  return isPro ? (
    <div className="min-h-screen" style={{ fontFamily: "'Georgia', 'Playfair Display', serif" }}>
      <ProNavbar />
      <main>
        <ProHero />
        <ProAbout />
        <ProSkills />
        <ProProjects />
        <ProContact />
      </main>
      <ProFooter />
    </div>
  ) : (
    <div className="font-body bg-bg text-text min-h-screen relative">
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <ModeProvider>
        <AppInner />
      </ModeProvider>
    </ThemeProvider>
  )
}

export default App
