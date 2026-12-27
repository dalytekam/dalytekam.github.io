import Section from './Section'

const LINK_STYLE =
  'inline-flex min-h-11 items-center font-semibold text-field underline underline-offset-4 hover:text-ink'

function Project({ project }) {
  return (
    <li className={project.picture ? 'grid gap-6 md:grid-cols-2 md:items-center md:gap-12' : 'max-w-[68ch]'}>
      {project.picture && (
        <img
          src={project.picture}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="h-auto w-full rounded-md border border-sky"
        />
      )}
      <div>
        <h3 className="text-2xl leading-tight font-bold">{project.title}</h3>
        <p className="mt-3 text-lg leading-relaxed">{project.summary}</p>
        {project.points.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-field">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {project.tags.length > 0 && (
          <p className="mt-4 text-quiet">
            <span className="font-semibold text-ink">Built with: </span>
            {project.tags.join(', ')}
          </p>
        )}
        <div className="mt-2 flex flex-wrap gap-x-6">
          {project.demoUrl && (
            <a href={project.demoUrl} className={LINK_STYLE}>
              Open the app
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} className={LINK_STYLE}>
              View the code
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

function Projects({ projects }) {
  if (projects.length === 0) return null

  return (
    <Section id="projects" title="Projects">
      <ul className="mt-10 space-y-16">
        {projects.map((project) => (
          <Project key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  )
}

export default Projects
