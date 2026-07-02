import { Mail, Github, Linkedin, Send } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 border-t border-border bg-surface/40">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-sm text-accent2">04</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Contact</h2>
        </div>
        <p className="font-mono text-sm text-muted mb-12">// let's build something</p>

        <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">
          <div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl mb-4 leading-snug">
              Have a project in mind?
              <br />
              <span className="text-accent">Let's talk about it.</span>
            </h3>
            <p className="text-muted leading-relaxed max-w-md mb-6">
              I'm currently available for freelance work — whether it's a full
              web app, a CRUD-heavy admin tool, or adding AI features to an
              existing product. Reach out and tell me what you're building.
            </p>
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-bg font-mono text-sm font-medium rounded hover:opacity-90 transition-opacity"
            >
              <Send size={16} />
              Send a message
            </a>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 font-mono text-sm min-w-[260px]">
            <p className="text-muted mb-4">// reach me here</p>
            <div className="space-y-3">
              <a href="mailto:your.email@example.com" className="flex items-center gap-3 text-text hover:text-accent transition-colors">
                <Mail size={16} className="text-accent" />
                your.email@example.com
              </a>
              <a href="#" className="flex items-center gap-3 text-text hover:text-accent transition-colors">
                <Github size={16} className="text-accent" />
                github.com/yourusername
              </a>
              <a href="#" className="flex items-center gap-3 text-text hover:text-accent transition-colors">
                <Linkedin size={16} className="text-accent" />
                linkedin.com/in/yourusername
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
