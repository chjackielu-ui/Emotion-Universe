export function getDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getRecentDateKeys(days: number, fromDate = new Date()) {
  return Array.from({ length: days }).map((_, index) => {
    const date = new Date(fromDate)
    date.setDate(fromDate.getDate() - index)
    return getDateKey(date)
  })
}

