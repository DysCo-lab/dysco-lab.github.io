import { Fragment } from "react";
import { people, type Project } from "../data/labData";
import { videoEmbedUrl } from "../lib/video";
import ImageGrid from "../components/ImageGrid";
import ProjectThumb from "../components/ProjectThumb";

export default function ProjectDetail({ project }: { project: Project }) {
  const leads = project.leadIds.flatMap((id) => people.find((p) => p.id === id) ?? []);
  const embedUrl = project.videoUrl ? videoEmbedUrl(project.videoUrl) : null;
  const links = project.links ?? [];

  return (
    <div className="project-detail">
      <div className="back-link">
        <a href="#/research">Back to research</a>
      </div>

      <h1>{project.title}</h1>
      {project.image && (
        <div className="project-hero">
          <ProjectThumb project={project} />
        </div>
      )}
      {project.description.split(/\n\n/).map((para) => (
        <p key={para}>{para}</p>
      ))}
      <p>
        Contact:{" "}
        {leads.map((lead, i) => (
          <Fragment key={lead.id}>
            {i > 0 && ", "}
            <a href={`#/people/${lead.id}`}>{lead.name}</a>
          </Fragment>
        ))}
      </p>

      <ImageGrid images={project.figures ?? []} />

      {project.videoUrl && (
        <>
          {embedUrl && (
            <iframe
              className="project-video"
              src={embedUrl}
              title={`Video: ${project.title}`}
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          )}
          <p>
            <a href={project.videoUrl} target="_blank" rel="noreferrer">
              Open the video in a new tab
            </a>
          </p>
        </>
      )}

      {links.length > 0 && (
        <>
          <h2 className="section-title">Publications</h2>
          <ul className="plain-list">
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
