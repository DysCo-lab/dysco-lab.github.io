import { colloquia, google, lab } from "../data/labData";
import { addTalkUrl, calendarEmbedUrl, calendarICalUrl, calendarSubscribeUrl, groupUrl } from "../lib/calendar";
import { formatDate, nowIn } from "../lib/dates";

export default function Schedule() {
  const now = nowIn(google.timeZone);
  const sorted = [...colloquia].sort((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)
  );
  const upcoming = sorted.filter((c) => `${c.date} ${c.end}` > now);
  const past = sorted.filter((c) => `${c.date} ${c.end}` <= now).reverse();

  const labId = google.labCalendarId.trim();
  const piId = google.piCalendarId.trim();

  return (
    <div>
      <h1 className="section-title">Schedule</h1>
      <p>
        The DysCo Lab meets for a weekly colloquium, joint group meetings, and one-on-one meetings
        with the PI. All times are India Standard Time (UTC+5:30).
      </p>

      {upcoming.length > 0 && (
        <section>
          <h2 className="subsection-title">Upcoming colloquia</h2>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time (IST)</th>
                  <th>Presenter</th>
                  <th>Topic</th>
                  <th>Location</th>
                  <th>
                    <span className="sr-only">Add to calendar</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((c) => (
                  <tr key={c.date + c.start}>
                    <td>{formatDate(c.date, true)}</td>
                    <td>
                      {c.start}–{c.end}
                    </td>
                    <td>
                      {c.presenter}
                      {c.affiliation && <div>{c.affiliation}</div>}
                    </td>
                    <td>{c.title}</td>
                    <td>{c.location}</td>
                    <td>
                      <a href={addTalkUrl(c, google.timeZone)} target="_blank" rel="noreferrer">
                        Add to calendar
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section>
        <h2 className="subsection-title">Colloquia and lab events</h2>
        {labId ? (
          <>
            <p>Colloquia, group meetings, defenses, and special events.</p>
            <iframe
              className="calendar-frame"
              src={calendarEmbedUrl(labId, "AGENDA", google.timeZone)}
              title="DysCo Lab calendar"
              loading="lazy"
            />
            <p>
              <a href={calendarSubscribeUrl(labId)} target="_blank" rel="noreferrer">
                Add this calendar to Google Calendar
              </a>
              {" · "}
              <a href={calendarICalUrl(labId)}>iCal feed for Apple Calendar or Outlook</a>
            </p>
          </>
        ) : (
          <p>
            The lab calendar is not connected yet. For colloquium dates, please{" "}
            <a href={`mailto:${lab.email || lab.piEmail}`}>email us</a>.
          </p>
        )}
      </section>

      <section>
        <h2 className="subsection-title">PI availability</h2>
        {piId ? (
          <>
            <p>Shows only when the PI is busy, without any event details.</p>
            <iframe
              className="calendar-frame week"
              src={calendarEmbedUrl(piId, "WEEK", google.timeZone)}
              title="PI availability (free/busy only)"
              loading="lazy"
            />
          </>
        ) : (
          <p>The PI’s availability calendar is not connected yet.</p>
        )}
        <p>
          To meet with the PI,{" "}
          {google.piBookingUrl && (
            <>
              <a href={google.piBookingUrl} target="_blank" rel="noreferrer">
                book a slot
              </a>{" "}
              or{" "}
            </>
          )}
          email <a href={`mailto:${lab.piEmail}`}>{lab.piEmail}</a> with a few candidate times.
        </p>
      </section>

      {google.mailingList && (
        <section>
          <h2 className="subsection-title">Mailing list</h2>
          Lab members should join the DysCo Google Group to hear about talks,
          group meetings, and special events.
          {google.remindersEnabled && " A reminder goes out a few hours before every colloquium."}
          <div>
            <a href={groupUrl(google.mailingList)} target="_blank" rel="noreferrer">
              Subscribe
            </a>
            {" · "}
            <a href={`mailto:${google.mailingList}`}>Email the list</a>
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 className="subsection-title">Past talks</h2>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Presenter</th>
                  <th>Topic</th>
                </tr>
              </thead>
              <tbody>
                {past.map((c) => (
                  <tr key={c.date + c.start}>
                    <td>{formatDate(c.date)}</td>
                    <td>
                      {c.presenter}
                      {c.affiliation && <div>{c.affiliation}</div>}
                    </td>
                    <td>{c.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
