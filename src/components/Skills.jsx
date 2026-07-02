const skillGroups = [
  {
    module: 'frontend',
    from: "'./client'",
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    module: 'backend',
    from: "'./server'",
    items: ['Node.js', 'Express', 'REST APIs', 'JWT Auth'],
  },
  {
    module: 'database',
    from: "'./data'",
    items: ['MongoDB', 'Mongoose', 'Schema Design'],
  },
  {
    module: '{ AI, RAG }',
    from: "'./intelligence'",
    items: ['OpenAI API', 'Prompt Engineering', 'RAG Pipelines', 'AI-assisted UX'],
  },
  {
    module: '{ DSA }',
    from: "'./fundamentals'",
    items: ['Data Structures', 'Algorithms', 'Problem Solving'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 border-t border-border bg-surface/40">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-sm text-accent2">02</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Skills</h2>
        </div>
        <p className="font-mono text-sm text-muted mb-12">// what I import into every project</p>

        <div className="rounded-lg border border-border bg-surface overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
            <span className="font-mono text-xs text-muted ml-2">stack.ts</span>
          </div>
          <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
            {skillGroups.map((group, i) => (
              <div key={i} className="mb-5 last:mb-0">
                <div className="whitespace-nowrap">
                  <span className="text-keyword">import</span>{' '}
                  <span className="text-text">{group.module}</span>{' '}
                  <span className="text-keyword">from</span>{' '}
                  <span className="text-accent">{group.from}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2 ml-4">
                  {group.items.map((item, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 rounded border border-border bg-bg text-muted hover:text-accent hover:border-accent/40 transition-colors text-[11px] sm:text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
