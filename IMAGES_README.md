# DysCo Lab — Images & Content Cheat Sheet

All site content lives in **`src/data/labData.ts`** — open that file and edit the
constants; the site updates automatically on rebuild.

---

The build shrinks images automatically and strips metadata such as GPS location, so
photos can be added straight from a phone. File names are case-sensitive.

## 1. Logo

`logo.imageSrc` in `labData.ts`, currently `public/images/logo.png`. The icon in
the browser tab is `public/favicon.png`.

The IIT Hyderabad emblem (header) and logo (footer) are official files from iith.ac.in
and mae.iith.ac.in. Do not recolour or stretch them.

## 2. Home page slider

Files go in `public/images/slides/`, listed in `sliderSlides`. The photo area is about
2.2 times as wide as it is tall, which suits wide group photos.

## 3. People

Files go in `public/images/people/`, named in each person's `photo` field. Photos
are cropped to an upright rectangle; if the face is off-centre, set `photoPosition`, for example
`"65% 38%"` (horizontal, vertical). Without a photo, initials are shown.

Roles: `pi`, `faculty`, `phd`, `dual`, `ms`, `jrf`, `staff`, `intern`, `alumni`.
When someone leaves, change their role to `alumni` and fill in `nextPosition`.
Their biography is then no longer shown.

## 4. Projects

Files go in `public/images/projects/`. `image` is the main picture;
`figures` takes a file name and a caption for each picture:

```ts
figures: [{ src: "plot.png", caption: "What the plot shows" }],
```

Sections without content are left out of the page.

## 5. Publications

Add entries to `publications`. Put `*` after each author who is on the People page
and their name is shown in bold. Sorting by date is automatic.

## 6. Calendars and mailing list

See `CALENDAR_SETUP.md`.
