const skillGroups = [
  { label: 'Frontend', skills: ['React', 'TypeScript', 'JavaScript', 'HTML5 & CSS3', 'Tailwind CSS'] },
  { label: 'Backend', skills: ['Node.js', 'Express.js', 'REST API Design', 'JWT Authentication'] },
  { label: 'Database', skills: ['MongoDB', 'Mongoose ODM', 'Schema Design', 'Aggregation Pipelines'] },
  { label: 'AI & Emerging', skills: ['OpenAI API', 'Prompt Engineering', 'RAG Pipelines', 'AI-assisted UX'] },
  { label: 'Foundations', skills: ['Data Structures', 'Algorithms', 'System Design Basics', 'Git & GitHub'] },
]

const S = {
  section: { padding: '100px 0', background: 'linear-gradient(180deg, #F9F4EE 0%, #FDF8F3 100%)', borderTop: '1px solid rgba(180,155,120,0.15)' },
  inner: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' },
  eyebrow: { fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C4874A', fontFamily: 'Georgia,serif', marginBottom: '12px' },
  h2: { fontFamily: 'Georgia,serif', fontSize: 'clamp(28px,4vw,44px)', fontWeight: '700', color: '#1A0F0A', lineHeight: '1.2', marginBottom: '16px', letterSpacing: '-0.02em' },
  divider: { width: '48px', height: '2px', background: 'linear-gradient(90deg, #C4874A, transparent)', marginBottom: '52px' },
}

export default function ProSkills() {
  return (
    <section id="skills" style={S.section}>
      <div style={S.inner}>
        <p style={S.eyebrow}>Technical Expertise</p>
        <h2 style={S.h2}>Tools I bring to every engagement.</h2>
        <div style={S.divider} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          {skillGroups.map((group, i) => (
            <div key={i} style={{
              padding: '28px 24px',
              borderRadius: '8px',
              background: '#FFFFFF',
              border: '1px solid rgba(180,155,120,0.2)',
              boxShadow: '0 2px 12px rgba(44,24,16,0.04)',
              transition: 'box-shadow 0.2s, border-color 0.2s',
            }}
              onMouseOver={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(44,24,16,0.08)'; e.currentTarget.style.borderColor = 'rgba(196,135,74,0.35)' }}
              onMouseOut={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(44,24,16,0.04)'; e.currentTarget.style.borderColor = 'rgba(180,155,120,0.2)' }}
            >
              <p style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C4874A', fontFamily: 'Georgia,serif', marginBottom: '20px', fontWeight: '600' }}>
                {group.label}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {group.skills.map((skill, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#C4874A', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: '#3D2B1F', fontFamily: 'Georgia,serif' }}>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency note */}
        <p style={{ marginTop: '48px', textAlign: 'center', fontSize: '13px', color: '#8B7355', fontFamily: 'Georgia,serif', fontStyle: 'italic' }}>
          Continuously learning — currently exploring system design, cloud infrastructure, and advanced AI architectures.
        </p>
      </div>
    </section>
  )
}
