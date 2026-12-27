import { profile } from '../content/profile'

const LINKS = [
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-field text-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-3 md:px-6"
      >
        <a href="#top" className="hidden min-h-11 items-center px-2 font-bold sm:flex">
          {profile.name}
        </a>
        <ul className="flex w-full justify-between sm:w-auto sm:gap-2">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="flex min-h-11 items-center px-2 text-[0.95rem] underline-offset-4 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
