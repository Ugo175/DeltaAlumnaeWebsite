// Chapter dates use Monroe's calendar, regardless of a visitor's timezone.
export function chapterToday(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => parts.find(part => part.type === type)!.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function eventIsVisible(eventDate: string, today: string): boolean {
  const lastDay = new Date(`${eventDate}T00:00:00Z`);
  if (Number.isNaN(lastDay.getTime())) return false;
  lastDay.setUTCDate(lastDay.getUTCDate() + 7);
  return today <= lastDay.toISOString().slice(0, 10);
}
