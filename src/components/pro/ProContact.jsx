import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'

const S = {
  section: { padding: '100px 0', background: 'linear-gradient(135deg, #2C1810 0%, #1A0F0A 100%)', borderTop: '1px solid rgba(180,155,120,0.15)', position: 'relative', overflow: 'hidden' },
  inner: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 },
}

export default function ProContact() {
  return (
    <section id="contact" style={S.section}>
      {/* Decorative */}
      <div style={{ position:'absolute', top:'-100px', right:'-100px', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle, rgba(196,135,74,0.08) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-80px', left:'-60px', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle, rgba(196,135,74,0.05) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div style={S.inner}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:'80px', alignItems:'center' }} className="pro-contact-grid">
          {/* Left */}
          <div>
            <p style={{ fontSize:'11px', letterSpacing:'0.14em', textTransform:'uppercase', color:'#C4874A', fontFamily:'Georgia,serif', marginBottom:'16px' }}>
              Get In Touch
            </p>
            <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(32px,4vw,52px)', fontWeight:'700', color:'#FDF8F3', lineHeight:'1.15', letterSpacing:'-0.02em', marginBottom:'24px' }}>
              Have a project in mind?<br />
              <span style={{ color:'#C4874A', fontStyle:'italic' }}>Let's work together.</span>
            </h2>
            <p style={{ fontSize:'16px', color:'#C8B49A', lineHeight:'1.8', fontFamily:'Georgia,serif', maxWidth:'460px', marginBottom:'40px' }}>
              I'm currently available for freelance engagements — whether it's a full web application, an admin system, or embedding AI into your product. Tell me what you're building.
            </p>
            <a
              href="mailto:your.email@example.com"
              style={{
                display:'inline-flex', alignItems:'center', gap:'10px',
                padding:'14px 32px', borderRadius:'4px',
                background:'#C4874A', color:'#FDF8F3',
                fontSize:'14px', fontFamily:'Georgia,serif', letterSpacing:'0.04em',
                textDecoration:'none', transition:'all 0.2s',
                boxShadow:'0 4px 20px rgba(196,135,74,0.3)',
              }}
              onMouseOver={e => { e.currentTarget.style.background='#D4975A'; e.currentTarget.style.boxShadow='0 6px 28px rgba(196,135,74,0.4)' }}
              onMouseOut={e => { e.currentTarget.style.background='#C4874A'; e.currentTarget.style.boxShadow='0 4px 20px rgba(196,135,74,0.3)' }}
            >
              Start a Conversation <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Right contact card */}
          <div style={{
            padding:'36px', borderRadius:'10px',
            background:'rgba(253,248,243,0.05)',
            border:'1px solid rgba(196,135,74,0.2)',
            backdropFilter:'blur(10px)',
          }}>
            <p style={{ fontSize:'12px', letterSpacing:'0.1em', textTransform:'uppercase', color:'#8B7355', fontFamily:'Georgia,serif', marginBottom:'28px' }}>
              Contact Details
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
              {[
                { icon: Mail, label: 'your.email@example.com', href: 'mailto:your.email@example.com' },
                { icon: Github, label: 'github.com/yourusername', href: '#' },
                { icon: Linkedin, label: 'linkedin.com/in/yourusername', href: '#' },
              ].map(({ icon: Icon, label, href }, i) => (
                <a key={i} href={href} style={{
                  display:'flex', alignItems:'center', gap:'14px',
                  color:'#C8B49A', textDecoration:'none',
                  fontSize:'14px', fontFamily:'Georgia,serif',
                  transition:'color 0.2s',
                  paddingBottom:'20px',
                  borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                }}
                  onMouseOver={e => e.currentTarget.style.color='#C4874A'}
                  onMouseOut={e => e.currentTarget.style.color='#C8B49A'}
                >
                  <div style={{ width:'36px', height:'36px', borderRadius:'8px', background:'rgba(196,135,74,0.1)', border:'1px solid rgba(196,135,74,0.2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon size={15} color="#C4874A" />
                  </div>
                  {label}
                </a>
              ))}
            </div>
            <div style={{ marginTop:'28px', padding:'16px', borderRadius:'8px', background:'rgba(196,135,74,0.08)', border:'1px solid rgba(196,135,74,0.15)' }}>
              <p style={{ fontSize:'12px', color:'#C4874A', fontFamily:'Georgia,serif', fontStyle:'italic', lineHeight:'1.6' }}>
                Typically respond within 24 hours. Based in Dhaka, Bangladesh — available for remote work globally.
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`.pro-contact-grid { @media (max-width:768px) { grid-template-columns: 1fr !important; gap: 40px !important; } }`}</style>
    </section>
  )
}
