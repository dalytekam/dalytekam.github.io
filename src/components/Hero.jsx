import photo from '../assets/daly.webp'
import { profile } from '../content/profile'
import CareerChart from './CareerChart'

function Hero({ jobs, today }) {
  return (
    <section id="top" className="bg-field text-white">
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:px-8 md:pt-14 md:pb-16">
        <div className="flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-6xl leading-[0.9] font-extrabold tracking-tighter md:text-8xl">
              {profile.name}
            </h1>
            <p className="mt-6 text-xl text-sky md:text-2xl">{profile.role}</p>
            <p className="mt-3 max-w-xl text-xl leading-snug md:text-2xl">{profile.intro}</p>
            <a
              href="#contact"
              className="mt-7 inline-flex min-h-12 items-center rounded-md bg-marigold px-6 text-lg font-bold text-ink hover:bg-white"
            >
              Contact me
            </a>
          </div>
          <img
            src={photo}
            alt="Daly Tekam"
            width="800"
            height="1000"
            className="-mb-6 -ml-5 h-auto w-60 md:-mt-10 md:-mr-6 md:mb-0 md:ml-0 md:w-96"
          />
        </div>
        <CareerChart jobs={jobs} today={today} />
      </div>
    </section>
  )
}

export default Hero
