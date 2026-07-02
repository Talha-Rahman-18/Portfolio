import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'
import { useMode } from '../../ModeContext'

const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Expertise' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export default function ProNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { toggleMode } = useMode()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(252,248,243,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(180,155,120,0.2)' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(100,70,30,0.06)' : 'none',
      }}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 sm:px-8 py-4">
        {/* Brand */}
        <div style={{ fontFamily: "'Georgia', serif" }}>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#2C1810', letterSpacing: '-0.02em' }}>
            Your Name
          </span>
          <span style={{ fontSize: '12px', color: '#8B7355', marginLeft: '8px', fontStyle: 'italic' }}>
            Full-Stack Developer
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              style={{
                fontSize: '13px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#5C4033',
                fontFamily: "'Georgia', serif",
                fontWeight: '400',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s',
                padding: '4px 0',
                borderBottom: '1px solid transparent',
              }}
              onMouseOver={e => { e.target.style.color = '#C4874A'; e.target.style.borderBottomColor = '#C4874A' }}
              onMouseOut={e => { e.target.style.color = '#5C4033'; e.target.style.borderBottomColor = 'transparent' }}
            >
              {tab.label}
            </button>
          ))}
          {/* Mode toggle */}
          <button
            onClick={toggleMode}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '4px',
              border: '1px solid #C4874A',
              background: 'transparent',
              color: '#C4874A',
              fontSize: '12px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: "'Georgia', serif",
              transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.currentTarget.style.background = '#C4874A'; e.currentTarget.style.color = '#FDF8F3' }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C4874A' }}
          >
            <Code2 size={13} />
            Dev Mode
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleMode}
            style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              padding: '6px 12px', borderRadius: '4px',
              border: '1px solid #C4874A', background: 'transparent',
              color: '#C4874A', fontSize: '11px', cursor: 'pointer',
              fontFamily: "'Georgia', serif",
            }}
          >
            <Code2 size={12} /> Dev
          </button>
          <button onClick={() => setOpen(!open)} style={{ color: '#2C1810', background: 'none', border: 'none', cursor: 'pointer' }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div style={{ background: 'rgba(252,248,243,0.98)', borderTop: '1px solid rgba(180,155,120,0.2)' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              className="block w-full text-left px-8 py-4"
              style={{
                fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase',
                color: '#5C4033', fontFamily: "'Georgia', serif",
                borderBottom: '1px solid rgba(180,155,120,0.1)',
                background: 'none', cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
