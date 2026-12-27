import { profile } from '../content/profile'
import Section from './Section'

function About() {
  return (
    <Section id="about" title="About me">
      <div className="mt-6 max-w-[68ch] space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}

export default About
