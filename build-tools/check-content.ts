import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { google, lab, logo, news, people, projects, publications, sliderSlides, colloquia } from "../src/data/labData";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^\d{2}:\d{2}$/;

function findProblems(publicDir: string): string[] {
  const problems: string[] = [];

  const unique = (what: string, ids: string[]) => {
    for (const id of new Set(ids.filter((v, i) => ids.indexOf(v) !== i))) {
      problems.push(`${what} "${id}" is used more than once`);
    }
  };
  unique("Project slug", projects.map((p) => p.slug));
  unique("Person id", people.map((p) => p.id));

  // Compare against directory listings so that upper/lower case mistakes are
  // caught on Windows and macOS too, not only once deployed.
  const image = (file: string, usedBy: string) => {
    const full = path.join(publicDir, file);
    const dir = path.dirname(full);
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(path.basename(full))) {
      problems.push(`Image public/${file} (${usedBy}) does not exist`);
    }
  };
  if (logo.useImage) image(logo.imageSrc, "logo");
  image(lab.institutionEmblem, "header");
  image(lab.institutionLogo, "footer");
  for (const s of sliderSlides) image(s.src, "home page slider");
  for (const p of people) if (p.photo) image(`images/people/${p.photo}`, p.name);
  for (const p of projects) {
    const files = [p.image, ...(p.figures ?? []).map((i) => i.src)];
    for (const f of files) if (f) image(`images/projects/${f}`, p.title);
    for (const id of p.leadIds) {
      if (!people.some((x) => x.id === id)) problems.push(`"${p.title}" has an unknown lead "${id}"`);
    }
  }

  const link = (url: string, usedBy: string) => {
    if (!/^https?:\/\/[^\s]+\.[^\s]+$/.test(url) || /\/\/(www\.)?example\.com/.test(url)) {
      problems.push(`Link "${url}" (${usedBy}) is not a real address`);
    }
  };
  for (const p of people) for (const l of p.links ?? []) link(l.url, p.name);
  for (const p of projects) {
    for (const l of p.links ?? []) link(l.url, p.title);
    if (p.videoUrl) link(p.videoUrl, p.title);
  }
  for (const p of publications) for (const l of p.links ?? []) link(l.url, p.title);
  for (const n of news) if (n.url) link(n.url, "news");
  if (google.piBookingUrl) link(google.piBookingUrl, "google.piBookingUrl");

  const ids = {
    "lab.email": lab.email,
    "google.labCalendarId": google.labCalendarId,
    "google.piCalendarId": google.piCalendarId,
    "google.mailingList": google.mailingList,
  };
  for (const [name, value] of Object.entries(ids)) {
    if (value && !EMAIL.test(value.trim())) {
      problems.push(`${name} should look like an email address, not "${value}" (paste the ID, not a link)`);
    }
  }

  for (const n of news) if (!DATE.test(n.date)) problems.push(`News date "${n.date}" is not YYYY-MM-DD`);
  for (const c of colloquia) {
    if (!DATE.test(c.date)) problems.push(`Colloquium date "${c.date}" is not YYYY-MM-DD`);
    if (!TIME.test(c.start) || !TIME.test(c.end)) problems.push(`Colloquium "${c.title}" needs times like "16:00"`);
  }
  return problems;
}

// Stops the build, with a readable message, on mistakes in labData.ts that
// would otherwise show up as broken pages, images or links.
export function checkContent(): Plugin {
  let publicDir = "";
  return {
    name: "check-content",
    apply: "build",
    configResolved(config) {
      publicDir = config.publicDir;
    },
    buildStart() {
      const problems = findProblems(publicDir);
      if (problems.length > 0) {
        this.error(`Please fix src/data/labData.ts:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
      }
    },
  };
}
