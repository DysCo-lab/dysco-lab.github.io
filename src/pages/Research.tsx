import { Fragment } from "react";
import { people, projects } from "../data/labData";
import ProjectThumb from "../components/ProjectThumb";

export default function Research() {
  return (
    <div>
      <h1 className="section-title">Research</h1>
      {projects.map((p) => {
        const href = `#/project/${p.slug}`;
        const leads = p.leadIds.flatMap((id) => people.find((x) => x.id === id) ?? []);
        return (
          <article key={p.slug} className="project-row">
            {p.image && (
              <a href={href} className="thumb" tabIndex={-1} aria-hidden>
                <ProjectThumb project={p} />
              </a>
            )}
            <div>
              <h2>
                <a href={href}>{p.title}</a>
              </h2>
              <p>{p.summary}</p>
              <p>
                Contact:{" "}
                {leads.map((lead, i) => (
                  <Fragment key={lead.id}>
                    {i > 0 && ", "}
                    <a href={`#/people/${lead.id}`}>{lead.name}</a>
                  </Fragment>
                ))}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
