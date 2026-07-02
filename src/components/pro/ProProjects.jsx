import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    num: '01',
    name: 'Admin Dashboard',
    category: 'Full-Stack Application',
    desc: 'A production-grade admin panel with role-based access control, full CRUD operations, and real-time analytics. Built for operational use with a focus on security and performance.',
    tags: ['React', 'Express', 'MongoDB', 'JWT'],
    links: { live: '#', code: '#' },
    highlight: true,
  },
  {
    num: '02',
    name: 'CRUD Suite',
    category: 'Full-Stack Collection',
    desc: 'A collection of full-stack CRUD applications covering real-world data patterns — from user management to inventory systems — each with clean REST APIs and thorough validation.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { live: '#', code: '#' },
    highlight: false,
  },
  {
    num: '03',
    name: 'AI Assistant App',
    category: 'AI Integration',
    desc: 'An OpenAI-powered chat interface with retrieval-augmented generation, enabling context-aware Q&A over custom data sources. Designed to make AI feel natural, not bolted on.',
    tags: ['React', 'TypeScript', 'OpenAI API', 'Node.js'],
    links: { live: '#', code: '#' },
    highlight: false,
  },
]

const S = {
  section: { padding: '100px 0', background: '#FFFFFF', borderTop: '1px solid rgba(180,155,120,0.15)' },
  inner: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' },
  eyebrow: { fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C4874A', fontFamily: 'Georgia,serif', marginBottom: '12px' },
  h2: { fontFamily: 'Georgia,serif', fontSize: 'clamp(28px,4vw,44px)', fontWeight: '700', color: '#1A0F0A', lineHeight: '1.2', marginBottom: '16px', letterSpacing: '-0.02em' },
  divider: { width: '48px', height: '2px', background: 'linear-gradient(90deg, #C4874A, transparent)', marginBottom: '52px' },
}

export default function ProProjects() {
  return (
    <section id="projects" style={S.section}>
      <div style={S.inner}>
        <p style={S.eyebrow}>Selected Work</p>
        <h2 style={S.h2}>Projects I'm proud to have built.</h2>
        <div style={S.divider} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {projects.map((p, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr auto',
              gap: '32px',
              alignItems: 'start',
              padding: '36px',
              borderRadius: '10px',
              border: p.highlight ? '1px solid rgba(196,135,74,0.4)' : '1px solid rgba(180,155,120,0.2)',
              background: p.highlight ? 'linear-gradient(135deg, #FDF8F3 0%, #F7EDE1 100%)' : '#FAFAF8',
              boxShadow: p.highlight ? '0 4px 24px rgba(196,135,74,0.08)' : 'none',
              transition: 'box-shadow 0.2s',
            }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '0 8px 40px rgba(44,24,16,0.08)'}
              onMouseOut={e => e.currentTarget.style.boxShadow = p.highlight ? '0 4px 24px rgba(196,135,74,0.08)' : 'none'}
              className="pro-project-card"
            >
              {/* Number */}
              <div style={{ paddingTop: '4px' }}>
                <span style={{ fontSize: '36px', fontWeight: '700', color: 'rgba(196,135,74,0.2)', fontFamily: 'Georgia,serif', lineHeight: '1' }}>
                  {p.num}
                </span>
              </div>

              {/* Content */}
              <div>
                <p style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4874A', fontFamily: 'Georgia,serif', marginBottom: '8px' }}>
                  {p.category}
                </p>
                <h3 style={{ fontFamily: 'Georgia,serif', fontSize: '22px', fontWeight: '700', color: '#1A0F0A', marginBottom: '12px' }}>
                  {p.name}
                </h3>
                <p style={{ fontSize: '14px', color: '#5C4033', lineHeight: '1.8', fontFamily: 'Georgia,serif', marginBottom: '20px', maxWidth: '600px' }}>
                  {p.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {p.tags.map((tag, j) => (
                    <span key={j} style={{
                      padding: '4px 12px', borderRadius: '20px',
                      fontSize: '11px', fontFamily: 'Georgia,serif',
                      background: 'rgba(196,135,74,0.08)',
                      border: '1px solid rgba(196,135,74,0.2)',
                      color: '#7A5C2E',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '4px' }} className="pro-proj-links">
                <a href={p.links.live} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '12px', color: '#2C1810', textDecoration: 'none',
                  fontFamily: 'Georgia,serif', letterSpacing: '0.04em',
                  transition: 'color 0.2s',
                }}
                  onMouseOver={e => e.currentTarget.style.color = '#C4874A'}
                  onMouseOut={e => e.currentTarget.style.color = '#2C1810'}
                >
                  <ArrowUpRight size={14} /> Live Demo
                </a>
                <a href={p.links.code} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '12px', color: '#2C1810', textDecoration: 'none',
                  fontFamily: 'Georgia,serif', letterSpacing: '0.04em',
                  transition: 'color 0.2s',
                }}
                  onMouseOver={e => e.currentTarget.style.color = '#C4874A'}
                  onMouseOut={e => e.currentTarget.style.color = '#2C1810'}
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .pro-project-card { grid-template-columns: 1fr !important; gap: 16px !important; }
          .pro-proj-links { flex-direction: row !important; }
        }
      `}</style>
    </section>
  )
}
