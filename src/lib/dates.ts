// Dates in labData.ts are plain "YYYY-MM-DD" strings. new Date("YYYY-MM-DD")
// means midnight UTC, which shows as the previous day in the Americas, so they
// are always formatted in UTC here.
export function formatDate(date: string, withWeekday = false): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: withWeekday ? "short" : undefined,
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// The current date and time in the lab's time zone, as "YYYY-MM-DD HH:MM".
export function nowIn(timeZone: string): string {
  return new Date().toLocaleString("sv-SE", { timeZone }).slice(0, 16);
}
