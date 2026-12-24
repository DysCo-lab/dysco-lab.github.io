# Connecting the Google calendars

Everything is pasted into the `google` block near the top of
`src/data/labData.ts`. A field left as `""` is hidden or shown as "not connected
yet", so you can fill them in one at a time.

| Field | What to paste | Who provides it |
| --- | --- | --- |
| `labCalendarId` | Already set to the main calendar of `dyscolab@gmail.com` | DysCo Gmail account |
| `piCalendarId` | Calendar ID of the PI's calendar | PI |
| `piBookingUrl` | Appointment booking page link (optional) | PI |
| `mailingList` | Google Group address | DysCo Gmail account |

The lab's Gmail address itself is `lab.email`, just above that block.

## Lab calendar (colloquia)

Do this on a computer; the phone app does not have these settings.

1. Sign in to <https://calendar.google.com> with the DysCo Gmail account.
2. In the list on the left, open the menu next to the account's calendar and
   choose **Settings and sharing**.
3. Under **Access permissions for events**, tick **Make available to public** and
   choose **See all event details**.
4. Under **Integrate calendar**, check that the **Calendar ID** is the same as
   `lab.email` in `labData.ts`.

Every event in this calendar is then public, with all its details. To keep some
events private, set their visibility to **Private** one by one, or create a
separate calendar for the public events (**Other calendars → + → Create new
calendar**), share that one instead, and paste its ID into `labCalendarId`.

After that, add colloquia to the calendar and they appear on the Schedule page
without touching the website. Put "Colloquium" in the event title so that the
reminder script recognises it.

## PI calendar (busy slots only)

1. The PI opens **Settings and sharing** for their calendar.
2. Tick **Make available to public** and choose
   **See only free/busy (hide details)**. This is the privacy setting: Google then
   sends the public only "busy" blocks, with no titles, places or guests.
3. Copy the **Calendar ID** and paste it into `piCalendarId`.
4. Before pushing, open the site in a private/incognito window and confirm that
   every block says only "busy".

Things the PI should know:

- The website cannot hide details by itself. If the calendar is ever switched to
  "See all event details", everything becomes public.
- The busy pattern itself is public, to anyone, not only to students.
- The ID of a person's main calendar is their email address, and it is visible in
  the page source.
- On an institute (Google Workspace) account, public sharing may be switched off
  by the administrator. In that case use a booking page (below), or a separate
  calendar on a personal account that contains only busy blocks.

**A more private alternative:** in Google Calendar, the PI can create an
**appointment schedule** and paste its booking link into `piBookingUrl`. Visitors
then see only the slots the PI chooses to offer. `piCalendarId` can stay empty.

## Mailing list

1. Create the group at <https://groups.google.com>, or open the existing one.
2. In **Group settings**, set **Who can see group** to **Anyone on the web**, and
   **Who can join group** to **Anyone can ask** (or **Anyone can join**).
   Otherwise the Subscribe link shows visitors an error.
3. Paste the group's address into `mailingList`.

## Reminder emails (optional)

`tools/colloquium-reminder.gs` emails the group about three hours before each
colloquium.

1. Signed in as the DysCo account, create a project at <https://script.google.com>.
2. Paste in the whole file, and fill in the two values at the top.
3. Choose the function `install`, click **Run**, and approve the permissions.
4. Make sure the DysCo account is allowed to post to the group.
5. Set `remindersEnabled: true` in `labData.ts` once the first reminder arrives.
