export default function ProFooter() {
  return (
    <footer style={{
      padding: '32px 0',
      background: '#0F0806',
      borderTop: '1px solid rgba(196,135,74,0.1)',
    }}>
      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'0 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
        <p style={{ fontSize:'13px', color:'#5C4033', fontFamily:'Georgia,serif' }}>
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <p style={{ fontSize:'13px', color:'#C4874A', fontFamily:'Georgia,serif', fontStyle:'italic' }}>
          Available for new projects
        </p>
      </div>
    </footer>
  )
}
