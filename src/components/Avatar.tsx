import { useState } from "react";
import type { Person } from "../data/labData";

// Shows images/people/<photo>, or the person's initials if there is no photo.
export default function Avatar({ person, size = 120 }: { person: Person; size?: number }) {
  const [failed, setFailed] = useState(false);
  const initials = person.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="avatar" style={{ width: size, height: size * 1.2 }}>
      {person.photo && !failed ? (
        <img
          // Relative path (no leading /) so the site also works under a subpath.
          src={`images/people/${encodeURIComponent(person.photo)}`}
          alt=""
          loading="lazy"
          style={{ objectPosition: person.photoPosition }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="avatar-fallback" aria-hidden>
          {initials}
        </div>
      )}
    </div>
  );
}
