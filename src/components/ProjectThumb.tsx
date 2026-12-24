import { useState } from "react";
import type { Project } from "../data/labData";

// The project's main image, or a plain tile with its name if there is none.
export default function ProjectThumb({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (!project.image || failed) {
    return <div className="thumb-fallback">{project.title}</div>;
  }
  return (
    <img
      src={`images/projects/${encodeURIComponent(project.image)}`}
      alt={project.title}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
