import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Briefcase } from 'lucide-react'
import { useTheme } from '../ThemeContext'
import { useMode } from '../ModeContext'

const tabs = [
  { id: 'home', label: 'home.jsx' },
  { id: 'about', label: 'about.md' },
  { id: 'skills', label: 'skills.json' },
  { id: 'projects', label: 'projects.tsx' },
  { id: 'contact', label: 'contact.js' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { theme, toggleTheme } = useTheme()
  const { toggleMode } = useMode()

  useEffect(() => {
    const onScroll = () => {
      const sections = tabs.map(t => document.getElementById(t.id))
      const scrollPos = window.scrollY + 120
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          setActive(tabs[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6">
        {/* Window controls + brand */}
        <div className="flex items-center gap-3 py-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
          </div>
          <span className="font-mono text-sm text-muted hidden sm:inline">~/portfolio</span>
        </div>

        {/* Desktop tabs */}
        <div className="hidden md:flex items-stretch h-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              className={`font-mono text-sm px-4 py-3 border-r border-border transition-colors relative ${
                active === tab.id
                  ? 'text-text bg-surface'
                  : 'text-muted hover:text-text hover:bg-surface/50'
              }`}
            >
              {active === tab.id && (
                <span className="absolute top-0 left-0 right-0 h-0.5 bg-accent"></span>
              )}
              {tab.label}
            </button>
          ))}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="px-4 flex items-center justify-center text-muted hover:text-accent transition-colors border-r border-border"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          {/* Mode toggle */}
          <button
            onClick={toggleMode}
            className="flex items-center gap-2 px-4 py-2 ml-2 my-auto rounded-md bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-all font-mono text-xs font-medium"
          >
            <Briefcase size={14} />
            Professional Mode
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={toggleMode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/30 text-accent font-mono text-[11px] mr-1"
          >
            <Briefcase size={12} />
            Pro
          </button>
          <button onClick={toggleTheme} className="p-2 text-muted hover:text-accent transition-colors">
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button className="p-2 text-text" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-surface">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              className={`block w-full text-left font-mono text-sm px-6 py-3 border-b border-border ${
                active === tab.id ? 'text-accent' : 'text-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
