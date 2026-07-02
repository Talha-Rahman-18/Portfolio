import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    name: 'admin-dashboard',
    comment: '// role-based admin panel with full CRUD and analytics',
    tags: ['React', 'Express', 'MongoDB', 'JWT'],
    desc: 'A full admin dashboard with authentication, role-based access, and CRUD operations for managing users, content, and data records — built for real operational use.',
    links: { live: '#', code: '#' },
  },
  {
    name: 'crud-suite',
    comment: '// a set of full-stack CRUD applications',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    desc: 'Multiple CRUD applications covering common real-world patterns: data entry, listing, filtering, editing, and deletion — with clean REST APIs and validation.',
    links: { live: '#', code: '#' },
  },
  {
    name: 'ai-assistant-app',
    comment: '// OpenAI-powered chat & RAG experiment',
    tags: ['React', 'TypeScript', 'OpenAI API', 'Node.js'],
    desc: 'An AI-integrated application exploring prompt design and retrieval-augmented generation to answer questions grounded in custom data sources.',
    links: { live: '#', code: '#' },
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-sm text-accent2">03</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Projects</h2>
        </div>
        <p className="font-mono text-sm text-muted mb-12">// a few things I've shipped</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group flex flex-col rounded-lg border border-border bg-surface p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-mono text-[11px] text-muted mb-3 leading-relaxed">{p.comment}</p>
              <h3 className="font-mono text-base text-text mb-2 group-hover:text-accent transition-colors">
                {p.name}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.tags.map((tag, j) => (
                  <span key={j} className="px-2 py-0.5 rounded text-[10px] font-mono border border-border text-muted">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-border">
                <a href={p.links.live} className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors">
                  <ExternalLink size={14} /> Live
                </a>
                <a href={p.links.code} className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors">
                  <Github size={14} /> Code
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="font-mono text-xs text-muted mt-8">
          // replace links above with your live demo &amp; repo URLs
        </p>
      </div>
    </section>
  )
}
