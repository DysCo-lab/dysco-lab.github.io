import { Fragment } from "react";
import { lab, publications, type Pub } from "../data/labData";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const monthIndex = (p: Pub) => (p.month ? MONTHS.indexOf(p.month) : -1);

// Newest first; entries without a month come last within their year.
const released = publications
  .filter((p) => !p.inPreparation)
  .sort((a, b) => b.year - a.year || monthIndex(b) - monthIndex(a));
const drafts = publications.filter((p) => p.inPreparation);

// Authors, "Title," Venue, Month Year. [DOI]
function Entry({ pub }: { pub: Pub }) {
  return (
    <li>
      {pub.authors.split(/,\s*/).map((author) => (
        <Fragment key={author}>
          {author.endsWith("*") ? <b>{author.slice(0, -1)}</b> : author}
          {", "}
        </Fragment>
      ))}
      “{pub.title},” {pub.inPreparation && "for "}
      <i>{pub.venue}</i>
      {!pub.inPreparation && `, ${pub.month ? `${pub.month} ` : ""}${pub.year}`}
      {pub.note && ` ${pub.note}`}.
      {pub.links?.map((l) => (
        <Fragment key={l.url}>
          {" "}
          <a href={l.url} target="_blank" rel="noreferrer">
            [{l.label}]
          </a>
        </Fragment>
      ))}
    </li>
  );
}

export default function Publications() {
  return (
    <div>
      <h1 className="section-title">Publications</h1>
      <p>
        Work by the lab and its PI since 2022, newest first. Lab members, past and present, are in{" "}
        <b>bold</b>. For the PI’s complete list, see{" "}
        <a href={lab.piScholarUrl} target="_blank" rel="noreferrer">
          Google Scholar
        </a>
        .
      </p>
      <ol className="pub-list">
        {released.map((p) => (
          <Entry key={p.title} pub={p} />
        ))}
      </ol>

      {drafts.length > 0 && (
        <>
          <h2 className="subsection-title">In preparation</h2>
          <ol className="pub-list" start={released.length + 1}>
            {drafts.map((p) => (
              <Entry key={p.title} pub={p} />
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
