export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-xs text-muted">
        <p>© {new Date().getFullYear()} — Built with React &amp; Tailwind</p>
        <p className="text-accent">// status: open for freelance work</p>
      </div>
    </footer>
  )
}
