# DysCo Lab Website

Source for the Dynamics and Control (DysCo) Lab website at IIT Hyderabad.
Based on the REx Lab template and deployed via GitHub Pages.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # build into dist/
npm run preview  # preview the production build
```

The site is a single-page app with hash-based routing (`#/research`,
`#/people`, …). All content (people, projects, publications, schedule,
Google integrations) lives in **`src/data/labData.ts`** — open that file
and edit it to change anything on the site.

## Deploy to GitHub Pages

The repository ships with a GitHub Actions workflow at
`.github/workflows/pages.yml`. To deploy:

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**
   (do **not** use "Deploy from a branch").
3. Push to `main` (or run the workflow manually from the Actions tab).
4. The workflow installs dependencies, runs `npm run build`, and publishes
   the self-contained `dist/` folder.

Because the site uses `vite-plugin-singlefile` and Vite is configured with
`base: "./"`, the build works for **both**:

- a user/organization Pages site at `https://<user>.github.io/` (root), and
- a project Pages site at `https://<user>.github.io/<repo>/` (subpath).

For a project site, also change `BASE` in `public/404.html` to `/<repo>/`.

### To set up a custom domain

Add a file called `public/CNAME` containing just the domain (e.g.
`dysco.mae.iith.ac.in`) and push. The workflow will publish it alongside
the site.

## Adding images

Put photos in `public/images/people/`, `projects/` or `slides/` and name the file
in `labData.ts`. Large files are fine: the build shrinks them and removes their
metadata. See `IMAGES_README.md`.

## Checks

`npm run build` type-checks the code and then checks `labData.ts`. It stops with a
message if two projects share a slug, an image file is missing, or a link is a
placeholder. The same checks run on GitHub, so a mistake cannot replace the live
site with a broken one.

## Calendars, mailing list and lab email

These are the fields marked `>>> FILL IN` in `src/data/labData.ts`.
Follow `CALENDAR_SETUP.md`.

## Project structure

```
src/
  App.tsx           top-level router and page titles
  data/labData.ts   all site content lives here
  pages/            one file per page
  components/       Navbar, Footer, Avatar, ImageSlider, ...
  lib/              dates, calendar links, video embeds
  index.css         all styling
build-tools/        content checks and image optimization (run by the build)
tools/              reminder script for Google Apps Script
```
