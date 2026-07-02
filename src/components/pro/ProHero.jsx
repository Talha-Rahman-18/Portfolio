import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

const PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face'

export default function ProHero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #FDF8F3 0%, #F7EDE1 50%, #F0E4D0 100%)',
        paddingTop: '80px',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,135,74,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', left: '3%',
        width: '200px', height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,135,74,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '5rem', alignItems: 'center' }}
             className="pro-hero-grid">
          {/* Left */}
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 14px', borderRadius: '20px',
              background: 'rgba(196,135,74,0.1)', border: '1px solid rgba(196,135,74,0.25)',
              marginBottom: '28px',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4CAF50', display: 'inline-block' }}></span>
              <span style={{ fontSize: '12px', color: '#8B6914', letterSpacing: '0.06em', fontFamily: 'Georgia,serif', fontStyle: 'italic' }}>
                Available for freelance work
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: 'clamp(38px, 5vw, 64px)',
              fontWeight: '700',
              color: '#1A0F0A',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              marginBottom: '24px',
            }}>
              Crafting digital<br />
              experiences with<br />
              <span style={{ color: '#C4874A', fontStyle: 'italic' }}>purpose & precision.</span>
            </h1>

            <p style={{
              fontSize: '17px',
              color: '#5C4033',
              lineHeight: '1.8',
              maxWidth: '480px',
              marginBottom: '40px',
              fontFamily: 'Georgia, serif',
            }}>
              I'm a full-stack web developer with a foundation in Computer Science,
              specializing in the MERN stack, TypeScript, and AI integration.
              I build clean, performant applications that solve real problems.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <a
                href="#projects"
                style={{
                  padding: '13px 28px',
                  background: '#2C1810',
                  color: '#FDF8F3',
                  fontFamily: 'Georgia,serif',
                  fontSize: '14px',
                  letterSpacing: '0.04em',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseOver={e => e.target.style.background = '#C4874A'}
                onMouseOut={e => e.target.style.background = '#2C1810'}
              >
                View My Work
              </a>
              <a
                href="#contact"
                style={{
                  padding: '12px 28px',
                  background: 'transparent',
                  color: '#2C1810',
                  fontFamily: 'Georgia,serif',
                  fontSize: '14px',
                  letterSpacing: '0.04em',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  border: '1px solid rgba(44,24,16,0.3)',
                  transition: 'all 0.2s',
                }}
                onMouseOver={e => { e.target.style.borderColor = '#C4874A'; e.target.style.color = '#C4874A' }}
                onMouseOut={e => { e.target.style.borderColor = 'rgba(44,24,16,0.3)'; e.target.style.color = '#2C1810' }}
              >
                Let's Talk
              </a>

              <div style={{ display: 'flex', gap: '16px', marginLeft: '6px' }}>
                {[
                  { icon: Github, href: '#', label: 'GitHub' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  { icon: Mail, href: '#contact', label: 'Email' },
                ].map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label}
                    style={{ color: '#8B7355', transition: 'color 0.2s' }}
                    onMouseOver={e => e.currentTarget.style.color = '#C4874A'}
                    onMouseOut={e => e.currentTarget.style.color = '#8B7355'}
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Photo card */}
          <div style={{ position: 'relative' }} className="pro-photo-col">
            {/* Decorative frame behind */}
            <div style={{
              position: 'absolute', top: '20px', left: '20px', right: '-20px', bottom: '-20px',
              borderRadius: '12px',
              border: '1px solid rgba(196,135,74,0.25)',
              background: 'transparent',
            }} />
            <div style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(44,24,16,0.15), 0 4px 20px rgba(44,24,16,0.1)',
              aspectRatio: '4/5',
            }}>
              <img
                src={PHOTO_URL}
                alt="Professional portrait"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={e => {
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #E8D5C0, #D4B896)'
                  e.target.style.display = 'none'
                }}
              />
              {/* Warm overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 50%, rgba(44,24,16,0.3) 100%)',
              }} />
              {/* Name card */}
              <div style={{
                position: 'absolute', bottom: '20px', left: '20px', right: '20px',
                padding: '16px 20px',
                background: 'rgba(253,248,243,0.92)',
                backdropFilter: 'blur(8px)',
                borderRadius: '8px',
                border: '1px solid rgba(196,135,74,0.2)',
              }}>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#1A0F0A', fontFamily: 'Georgia,serif', marginBottom: '2px' }}>
                  Your Name
                </p>
                <p style={{ fontSize: '12px', color: '#8B7355', fontFamily: 'Georgia,serif', fontStyle: 'italic' }}>
                  Full-Stack Developer · CSE @ AIUB
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', gap: '0', marginTop: '60px',
          borderTop: '1px solid rgba(180,155,120,0.2)',
          paddingTop: '36px',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '1+', label: 'Years of experience' },
            { num: '10+', label: 'Projects shipped' },
            { num: '5+', label: 'Technologies mastered' },
            { num: '100%', label: 'Commitment to quality' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: '1', minWidth: '120px',
              padding: '0 24px', textAlign: 'center',
              borderRight: i < 3 ? '1px solid rgba(180,155,120,0.2)' : 'none',
            }}>
              <p style={{ fontSize: '32px', fontWeight: '700', color: '#C4874A', fontFamily: 'Georgia,serif', lineHeight: '1' }}>
                {s.num}
              </p>
              <p style={{ fontSize: '11px', color: '#8B7355', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: '6px', fontFamily: 'Georgia,serif' }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a href="#about" style={{
        position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
        color: '#8B7355', animation: 'bounce 2s infinite',
      }}>
        <ArrowDown size={20} />
      </a>

      <style>{`
        @media (max-width: 768px) {
          .pro-hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .pro-photo-col { max-width: 280px; margin: 0 auto; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-6px); }
        }
      `}</style>
    </section>
  )
}
