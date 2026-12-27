const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']

const formatMonth = (value) => {
  if (value === 'present') return 'present'
  const [year, month] = value.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

export const formatPeriod = ({ start, end }) =>
  [start, end].filter(Boolean).map(formatMonth).join(' to ')

export const toMonthNumber = (value) => {
  const [year, month] = value.split('-').map(Number)
  return year * 12 + month - 1
}
