import type { Colloquium } from "../data/labData";

// Builds Google Calendar links from a calendar ID (see `google` in labData.ts).

export function calendarEmbedUrl(id: string, mode: "AGENDA" | "WEEK", timeZone: string): string {
  const params = new URLSearchParams({
    src: id,
    ctz: timeZone,
    mode,
    wkst: "2", // weeks start on Monday
    showTitle: "0",
    showPrint: "0",
    showTabs: "0",
    showCalendars: "0",
  });
  return `https://calendar.google.com/calendar/embed?${params}`;
}

export function calendarSubscribeUrl(id: string): string {
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ cid: id })}`;
}

export function calendarICalUrl(id: string): string {
  return `https://calendar.google.com/calendar/ical/${encodeURIComponent(id)}/public/basic.ics`;
}

export function addTalkUrl(talk: Colloquium, timeZone: string): string {
  const stamp = (time: string) => `${talk.date}T${time}00`.replace(/[-:]/g, "");
  const speaker = talk.affiliation ? `${talk.presenter} (${talk.affiliation})` : talk.presenter;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: talk.title,
    dates: `${stamp(talk.start)}/${stamp(talk.end)}`,
    ctz: timeZone,
    details: `Speaker: ${speaker}`,
    location: talk.location,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function groupUrl(groupEmail: string): string {
  return `https://groups.google.com/g/${encodeURIComponent(groupEmail.split("@")[0])}`;
}
