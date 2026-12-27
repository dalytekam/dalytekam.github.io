function Section({ id, title, className = '', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export default Section
