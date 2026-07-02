import { GraduationCap, Code2, Sparkles } from 'lucide-react'

const points = [
  {
    icon: GraduationCap,
    title: 'CSE Student @ AIUB',
    desc: 'Currently studying Computer Science & Engineering, applying coursework directly to real-world projects.',
  },
  {
    icon: Code2,
    title: '1+ Year Building Real Apps',
    desc: 'Shipped multiple CRUD applications and a full admin dashboard, covering the entire stack from database to UI.',
  },
  {
    icon: Sparkles,
    title: 'AI-Curious by Default',
    desc: 'Actively exploring RAG pipelines, OpenAI integrations, and how AI features fit naturally into products.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-sm text-accent2">01</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">About</h2>
        </div>
        <p className="font-mono text-sm text-muted mb-12">// a quick readme</p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              I'm a full-stack web developer with a problem-solving mindset rooted
              in <span className="text-text">data structures &amp; algorithms</span>,
              combined with hands-on experience shipping production-style apps.
            </p>
            <p>
              My day-to-day toolkit is the <span className="text-text">MERN stack with TypeScript</span>,
              styled with Tailwind CSS — but I'm equally comfortable writing
              plain HTML, CSS, and vanilla JS when a project calls for it.
            </p>
            <p>
              What sets my work apart is a growing focus on{' '}
              <span className="text-accent">practical AI integration</span> — using
              the OpenAI API and exploring RAG (Retrieval-Augmented Generation) to
              build smarter, more useful applications rather than bolting on AI as
              a gimmick.
            </p>
            <p>
              I'm adaptive, fast at picking up new tools, and genuinely enjoy the
              process of building — whether that's a landing page, a full admin
              panel, or an AI-powered feature.
            </p>
          </div>

          <div className="space-y-4">
            {points.map((p, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-lg border border-border bg-surface hover:border-accent/40 transition-colors">
                <div className="shrink-0 w-10 h-10 rounded-md bg-bg border border-border flex items-center justify-center text-accent">
                  <p.icon size={18} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-text mb-1">{p.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
