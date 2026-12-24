import { Fragment } from "react";
import { peopleGroups, projects, type Person } from "../data/labData";
import Avatar from "../components/Avatar";

export default function PersonDetail({ person }: { person: Person }) {
  const group = peopleGroups.find((g) => g.roles.includes(person.role));
  const isAlumni = person.role === "alumni";
  const position = isAlumni
    ? [person.positionAtDysCo, person.nextPosition].filter(Boolean).join("; now ")
    : person.topic;
  const ownProjects = projects.filter((p) => p.leadIds.includes(person.id));

  return (
    <div className="person-detail">
      <div className="back-link">
        <a href="#/people">Back to people</a>
      </div>
      <div className="person-head">
        <Avatar person={person} size={170} />
        <div>
          <h1>{person.name}</h1>
          <div>{group?.label.replace(/s$/, "")}</div>
          {position && <div>{position}</div>}
          {person.email && (
            <div>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </div>
          )}
          {person.links && person.links.length > 0 && (
            <div>
              {person.links.map((l, i) => (
                <Fragment key={l.url}>
                  {i > 0 && " | "}
                  <a href={l.url} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Alumni bios were written while they were here, so they are out of date. */}
      {!isAlumni &&
        person.bio?.split(/\n\n/).map((para) => (
          <p key={para} className="person-bio">
            {para}
          </p>
        ))}

      {ownProjects.length > 0 && (
        <>
          <h2 className="subsection-title">Projects</h2>
          <ul className="plain-list">
            {ownProjects.map((p) => (
              <li key={p.slug}>
                <a href={`#/project/${p.slug}`}>{p.title}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
