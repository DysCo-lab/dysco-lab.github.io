import { useRef, useState } from "react";
import type { ProjectImage } from "../data/labData";

const url = (img: ProjectImage) => `images/projects/${encodeURIComponent(img.src)}`;

// Thumbnails that open full-size in a native <dialog> (closes with Esc,
// the close button, or a click outside the picture).
export default function ImageGrid({ images = [] }: { images?: ProjectImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectImage | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="image-grid">
        {images.map((img) => (
          <figure key={img.src}>
            <button
              type="button"
              aria-label={`Enlarge: ${img.caption ?? "project image"}`}
              onClick={() => {
                setSelected(img);
                dialogRef.current?.showModal();
              }}
            >
              <img src={url(img)} alt={img.caption ?? "Project image"} loading="lazy" />
            </button>
            {img.caption && <figcaption>{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={selected?.caption ?? "Project image"}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {selected && (
          <figure>
            <img src={url(selected)} alt={selected.caption ?? "Project image"} />
            {selected.caption && <figcaption>{selected.caption}</figcaption>}
          </figure>
        )}
        <button
          type="button"
          className="lightbox-close"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </button>
      </dialog>
    </>
  );
}
