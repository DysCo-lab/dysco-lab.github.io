/**
 * Emails the lab's Google Group a few hours before each colloquium.
 *
 * Runs in Google Apps Script under the DysCo Gmail account, not on the website.
 * Setup: see "Reminder emails" in CALENDAR_SETUP.md.
 */

// >>> FILL IN both values.
const CALENDAR_ID = ""; // same as google.labCalendarId in src/data/labData.ts
const GROUP_EMAIL = ""; // same as google.mailingList in src/data/labData.ts

const KEYWORD = "colloquium"; // only events with this word in the title
const HOURS_BEFORE = 3;

/** Run this once by hand. It asks for permission and starts the timer. */
function install() {
  if (!CALENDAR_ID || !GROUP_EMAIL) throw new Error("Fill in CALENDAR_ID and GROUP_EMAIL first.");
  if (!CalendarApp.getCalendarById(CALENDAR_ID)) throw new Error("This account cannot open that calendar.");
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "sendReminders")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sendReminders").timeBased().everyMinutes(15).create();
}

/** Called by the timer every 15 minutes. */
function sendReminders() {
  const now = new Date();
  const until = new Date(now.getTime() + HOURS_BEFORE * 60 * 60 * 1000);
  const sent = PropertiesService.getScriptProperties();
  const calendar = CalendarApp.getCalendarById(CALENDAR_ID);

  calendar.getEvents(now, until).forEach((event) => {
    const start = event.getStartTime();
    if (event.isAllDayEvent() || start <= now) return;
    if (!event.getTitle().toLowerCase().includes(KEYWORD)) return;

    // Remember what was sent, so each talk is announced once.
    const key = event.getId() + "@" + start.getTime();
    if (sent.getProperty(key)) return;

    const when = Utilities.formatDate(start, "Asia/Kolkata", "EEEE, d MMMM yyyy 'at' HH:mm 'IST'");
    const body = [
      event.getTitle(),
      when,
      event.getLocation() ? "Venue: " + event.getLocation() : "",
      "",
      event.getDescription().replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""),
      "",
      "https://dysco-lab.github.io/#/schedule",
    ].join("\n");
    MailApp.sendEmail(GROUP_EMAIL, "Reminder: " + event.getTitle(), body);
    sent.setProperty(key, "1");
  });

  // Forget talks that are over.
  sent.getKeys().forEach((key) => {
    if (Number(key.split("@").pop()) < now.getTime()) sent.deleteProperty(key);
  });
}
