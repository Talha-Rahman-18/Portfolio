import { useState, useEffect } from 'react'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'

const lines = [
  { prompt: '$', text: 'whoami', delay: 300 },
  { prompt: '>', text: 'Full-Stack Developer · CSE Student @ AIUB', delay: 600, color: 'text-text' },
  { prompt: '$', text: 'cat stack.txt', delay: 900 },
  { prompt: '>', text: 'MERN · TypeScript · Tailwind · OpenAI API', delay: 1200, color: 'text-accent' },
  { prompt: '$', text: 'status --availability', delay: 1500 },
  { prompt: '>', text: 'Open for freelance projects', delay: 1800, color: 'text-accent2' },
]

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const timers = lines.map((_, i) =>
      setTimeout(() => setVisibleLines(i + 1), lines[i].delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto w-full">
        {/* Photo + name row */}
        <div className="flex items-center gap-5 mb-10 fade-up">
          <div className="relative shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-accent/50 shadow-lg shadow-accent/10">
              <img
                src={PHOTO_URL}
                alt="Developer portrait"
                className="w-full h-full object-cover"
                onError={e => { e.target.style.display='none'; e.target.parentElement.style.background='rgb(var(--color-surface2))' }}
              />
            </div>
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#27c93f] border-2 border-bg" title="Available"></span>
          </div>
          <div>
            <p className="font-mono text-xs text-muted mb-0.5">// hello world, I'm</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">Your Name</h2>
            <p className="font-mono text-sm text-accent">Full-Stack Developer · AIUB</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
          {/* Left: intro text */}
          <div>
            <p className="font-mono text-sm text-accent mb-4 fade-up">
              // building reliable products, end to end
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 fade-up" style={{ animationDelay: '0.1s' }}>
              I build fast, clean,
              <br />
              full-stack web apps —
              <br />
              <span className="text-accent">with AI built in.</span>
            </h1>
            <p className="text-muted text-base sm:text-lg max-w-md mb-8 fade-up" style={{ animationDelay: '0.2s' }}>
              Hi, I'm a full-stack developer specializing in the MERN ecosystem,
              TypeScript, and integrating AI features like RAG and chat assistants
              into real products.
            </p>
            <div className="flex flex-wrap items-center gap-4 fade-up" style={{ animationDelay: '0.3s' }}>
              <a
                href="#projects"
                className="px-5 py-2.5 bg-accent text-bg font-mono text-sm font-medium rounded hover:opacity-90 transition-opacity"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 border border-border text-text font-mono text-sm font-medium rounded hover:border-accent hover:text-accent transition-colors"
              >
                Hire Me
              </a>
              <div className="flex items-center gap-3 ml-1">
                <a href="#" aria-label="GitHub" className="text-muted hover:text-accent transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-muted hover:text-accent transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#contact" aria-label="Email" className="text-muted hover:text-accent transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: terminal window */}
          <div className="rounded-lg border border-border bg-surface overflow-hidden shadow-2xl fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
              <span className="font-mono text-xs text-muted ml-2">bash</span>
            </div>
            <div className="p-5 font-mono text-sm min-h-[260px]">
              {lines.slice(0, visibleLines).map((line, i) => (
                <div key={i} className="mb-2 flex gap-2">
                  <span className="text-muted shrink-0">{line.prompt}</span>
                  <span className={line.color || 'text-muted'}>{line.text}</span>
                </div>
              ))}
              {visibleLines >= lines.length && (
                <div className="flex gap-2">
                  <span className="text-muted">$</span>
                  <span className="w-2 h-4 bg-accent cursor-blink inline-block"></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-accent transition-colors animate-bounce"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
