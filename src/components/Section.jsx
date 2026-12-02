// Shared wrapper: consistent width, spacing and heading for every section.
export default function Section({ id, title, intro, children, alt = false }) {
  return (
    <section id={id} className={`border-t border-line py-16 sm:py-24 ${alt ? 'bg-card' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id={`${id}-title`} className="h2">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
