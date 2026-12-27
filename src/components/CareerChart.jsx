import { formatPeriod, toMonthNumber } from './dates'

// Draws each job as a bar on a shared time axis, so length shows how long it lasted.
function CareerChart({ jobs, today }) {
  const dated = jobs.filter((job) => job.start && job.end)
  if (dated.length === 0) return null

  const now = toMonthNumber(today) + 1
  const spans = dated
    .map((job) => ({
      job,
      from: toMonthNumber(job.start),
      to: job.end === 'present' ? now : toMonthNumber(job.end) + 1,
    }))
    .sort((a, b) => a.from - b.from)

  const firstYear = Math.floor(spans[0].from / 12)
  const axisStart = firstYear * 12
  const axisLength = Math.max(now, ...spans.map((span) => span.to)) - axisStart
  const toPercent = (months) => `${(months / axisLength) * 100}%`
  const years = Array.from({ length: Math.ceil(axisLength / 12) }, (_, index) => firstYear + index)

  return (
    <div className="mt-12 md:mt-16">
      <p className="text-sky">My jobs since {firstYear}, drawn to scale</p>
      <div className="relative mt-3">
        <div aria-hidden="true" className="absolute inset-0">
          {years.map((year, index) => (
            <span
              key={year}
              className="absolute inset-y-0 border-l border-sky/25"
              style={{ left: toPercent(index * 12) }}
            />
          ))}
        </div>
        <ol className="relative py-2">
          {spans.map(({ job, from, to }) => {
            const start = from - axisStart
            const end = to - axisStart
            const labelBefore = end / axisLength > 0.6
            return (
              <li key={job.id}>
                <a href={`#${job.id}`} className="group relative block h-11">
                  <span
                    className={`absolute inset-y-2 rounded-sm group-hover:bg-white ${
                      job.end === 'present' ? 'bg-marigold' : 'bg-sky'
                    }`}
                    style={{ left: toPercent(start), width: toPercent(end - start) }}
                  />
                  <span
                    className="absolute inset-y-0 flex items-center px-2.5 font-semibold whitespace-nowrap group-hover:underline"
                    style={
                      labelBefore
                        ? { right: toPercent(axisLength - start) }
                        : { left: toPercent(end) }
                    }
                  >
                    {job.company}
                    <span className="sr-only">, {formatPeriod(job)}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
      <div aria-hidden="true" className="relative h-6 text-sm text-sky">
        {years.map((year, index) => (
          <span
            key={year}
            className={`absolute pl-1.5 ${index % 2 ? 'max-sm:hidden' : ''}`}
            style={{ left: toPercent(index * 12) }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  )
}

export default CareerChart
