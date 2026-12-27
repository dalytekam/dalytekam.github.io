import { certifications, education, skills } from '../content/profile'
import Section from './Section'

function Skills() {
  return (
    <Section id="skills" title="Skills" className="bg-mist">
      <dl className="mt-8 max-w-4xl">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-1 border-t border-sky py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="text-lg font-bold">{group}</dt>
            <dd className="text-lg leading-relaxed">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold">Certifications</h3>
          <ul className="mt-4 space-y-2 text-lg">
            {certifications.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold">Education and training</h3>
          <ul className="mt-4 space-y-4 text-lg">
            {education.map(({ title, place, when }) => (
              <li key={title}>
                {title}
                <span className="block text-quiet">
                  {place}, {when}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default Skills
