import { profile } from '../content/profile'

function Contact() {
  return (
    <footer id="contact" className="bg-field text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Contact me</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex min-h-11 items-center text-[clamp(1.25rem,5.5vw,3rem)] font-semibold text-marigold underline decoration-2 underline-offset-8 hover:text-white"
        >
          {profile.email}
        </a>
        <ul className="mt-6 flex gap-8 text-lg">
          {profile.links.map(({ label, url }) => (
            <li key={url}>
              <a href={url} className="flex min-h-11 items-center underline underline-offset-4 hover:text-marigold">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Contact
