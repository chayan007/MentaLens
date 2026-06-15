export function AmbientGlass() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="ambient-glass-blob -left-32 top-20 h-96 w-96 bg-brand-sage/30 dark:bg-brand-sage/15" />
      <div className="ambient-glass-blob -right-24 top-1/3 h-[28rem] w-[28rem] bg-brand-gold/25 dark:bg-brand-gold/10" />
      <div className="ambient-glass-blob bottom-0 left-1/4 h-80 w-80 bg-brand-teal/20 dark:bg-brand-teal/12" />
      <div className="absolute inset-0 opacity-[0.35] dark:opacity-20 [background-image:linear-gradient(rgba(137,184,162,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(137,184,162,0.05)_1px,transparent_1px)] [background-size:64px_64px]" />
    </div>
  )
}
