import { formatPeriod } from './dates'
import Section from './Section'

const TASKS_SHOWN = 3

function TaskList({ tasks }) {
  return (
    <ul className="max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-field">
      {tasks.map((task) => (
        <li key={task}>{task}</li>
      ))}
    </ul>
  )
}

function Job({ job }) {
  const hidden = job.tasks.slice(TASKS_SHOWN)

  return (
    <li id={job.id} className="grid gap-4 border-t-2 border-ink pt-6 md:grid-cols-[16rem_1fr] md:gap-10">
      <div className="flex items-start gap-4 md:flex-col">
        {job.logo && (
          <img src={job.logo} alt="" loading="lazy" className="size-12 rounded-md bg-white object-contain" />
        )}
        <div>
          <h3 className="text-2xl leading-tight font-bold">{job.company}</h3>
          <p className="mt-1">{job.title}</p>
          <p className="text-quiet">{formatPeriod(job)}</p>
        </div>
      </div>
      <div>
        <TaskList tasks={job.tasks.slice(0, TASKS_SHOWN)} />
        {hidden.length > 0 && (
          <details className="group mt-1">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center font-semibold text-field underline underline-offset-4 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show {hidden.length} more</span>
              <span className="hidden group-open:inline">Show fewer</span>
            </summary>
            <TaskList tasks={hidden} />
          </details>
        )}
        {job.techStack.length > 0 && (
          <p className="mt-4 max-w-[68ch] text-quiet">
            <span className="font-semibold text-ink">Used here: </span>
            {job.techStack.join(', ')}
          </p>
        )}
      </div>
    </li>
  )
}

function Experience({ jobs }) {
  if (jobs.length === 0) return null

  return (
    <Section id="experience" title="Experience" className="bg-mist">
      <ol className="mt-10 space-y-12">
        {jobs.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </ol>
    </Section>
  )
}

export default Experience
