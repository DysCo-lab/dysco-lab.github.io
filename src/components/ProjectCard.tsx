import type { Project } from "../data/labData";
import ProjectThumb from "./ProjectThumb";

// Picture and title, for the grid on the home page.
export default function ProjectCard({ project }: { project: Project }) {
  const href = `#/project/${project.slug}`;
  return (
    <div>
      {/* The title below links to the same page, so this one is skipped by keyboards. */}
      <a href={href} className="thumb" tabIndex={-1} aria-hidden>
        <ProjectThumb project={project} />
      </a>
      <h3>
        <a href={href}>{project.title}</a>
      </h3>
    </div>
  );
}
