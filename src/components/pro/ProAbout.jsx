import { GraduationCap, Code2, Sparkles, Download } from 'lucide-react'

const PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face'

const points = [
  { icon: GraduationCap, title: 'BSc in Computer Science', desc: 'Currently pursuing Computer Science & Engineering at AIUB, with coursework in algorithms, systems design, and software engineering.' },
  { icon: Code2, title: 'Full-Stack Development', desc: 'Over a year of hands-on experience building production-grade applications — from REST APIs to responsive frontends — across the full stack.' },
  { icon: Sparkles, title: 'AI Integration Specialist', desc: 'Passionate about embedding practical AI — RAG pipelines, OpenAI integrations, and intelligent UX patterns — into real-world products.' },
]

const S = {
  section: {
    padding: '100px 0',
    background: '#FFFFFF',
    borderTop: '1px solid rgba(180,155,120,0.15)',
  },
  inner: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' },
  eyebrow: { fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C4874A', fontFamily: 'Georgia,serif', marginBottom: '12px' },
  h2: { fontFamily: "'Georgia', serif", fontSize: 'clamp(28px,4vw,44px)', fontWeight: '700', color: '#1A0F0A', lineHeight: '1.2', marginBottom: '16px', letterSpacing: '-0.02em' },
  divider: { width: '48px', height: '2px', background: 'linear-gradient(90deg, #C4874A, transparent)', marginBottom: '40px' },
  body: { fontSize: '16px', color: '#5C4033', lineHeight: '1.85', fontFamily: 'Georgia,serif' },
}

export default function ProAbout() {
  return (
    <section id="about" style={S.section}>
      <div style={S.inner}>
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '6rem', alignItems: 'start' }}
             className="pro-about-grid">
          {/* Photo */}
          <div style={{ position: 'relative' }} className="pro-about-photo">
            <div style={{
              borderRadius: '8px', overflow: 'hidden',
              boxShadow: '0 12px 40px rgba(44,24,16,0.12)',
              aspectRatio: '3/4',
            }}>
              <img src={PHOTO_URL} alt="About portrait" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.parentElement.style.background = 'linear-gradient(135deg,#E8D5C0,#D4B896)'; e.target.style.display='none' }} />
            </div>
            {/* Experience badge */}
            <div style={{
              position: 'absolute', bottom: '-20px', right: '-20px',
              padding: '20px', borderRadius: '8px',
              background: '#2C1810', color: '#FDF8F3',
              textAlign: 'center', boxShadow: '0 8px 24px rgba(44,24,16,0.2)',
            }}>
              <p style={{ fontSize: '32px', fontWeight: '700', fontFamily: 'Georgia,serif', color: '#C4874A', lineHeight: '1' }}>1+</p>
              <p style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '4px', fontFamily: 'Georgia,serif', color: '#C8B49A' }}>Years Building</p>
            </div>
          </div>

          {/* Content */}
          <div style={{ paddingTop: '8px' }}>
            <p style={S.eyebrow}>About Me</p>
            <h2 style={S.h2}>A developer who cares about the craft.</h2>
            <div style={S.divider} />

            <div style={{ ...S.body, marginBottom: '32px' }}>
              <p style={{ marginBottom: '16px' }}>
                I'm a full-stack web developer and Computer Science student at AIUB with a deep interest in building digital products that are both technically sound and genuinely useful.
              </p>
              <p style={{ marginBottom: '16px' }}>
                My expertise centers on the <strong style={{ color: '#2C1810' }}>MERN stack with TypeScript</strong> — I've shipped admin dashboards, CRUD applications, and AI-integrated tools that go beyond the tutorial. I care deeply about code quality, performance, and the experience of the people using what I build.
              </p>
              <p>
                What differentiates my work is a thoughtful approach to <strong style={{ color: '#2C1810' }}>AI integration</strong> — not bolted on as a feature, but woven into the product where it genuinely adds value.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}>
              {points.map((p, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '16px', alignItems: 'flex-start',
                  padding: '20px', borderRadius: '8px',
                  border: '1px solid rgba(180,155,120,0.2)',
                  background: 'rgba(252,248,243,0.6)',
                  transition: 'border-color 0.2s',
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px', shrink: 0,
                    background: 'rgba(196,135,74,0.1)', border: '1px solid rgba(196,135,74,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <p.icon size={16} color="#C4874A" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1A0F0A', fontFamily: 'Georgia,serif', marginBottom: '4px' }}>{p.title}</h3>
                    <p style={{ fontSize: '13px', color: '#6B5744', lineHeight: '1.7', fontFamily: 'Georgia,serif' }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 24px', borderRadius: '4px',
              background: 'transparent', color: '#2C1810',
              border: '1px solid rgba(44,24,16,0.3)',
              fontSize: '13px', letterSpacing: '0.04em', textDecoration: 'none',
              fontFamily: 'Georgia,serif', transition: 'all 0.2s',
            }}
              onMouseOver={e => { e.currentTarget.style.background = '#2C1810'; e.currentTarget.style.color = '#FDF8F3' }}
              onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2C1810' }}
            >
              <Download size={14} /> Download CV
            </a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .pro-about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .pro-about-photo { max-width: 260px !important; margin: 0 auto; }
        }
      `}</style>
    </section>
  )
}
