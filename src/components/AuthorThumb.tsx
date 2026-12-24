import Avatar from "./Avatar";
import type { Person } from "../data/labData";

// Photo and name side by side, linking to the person's page.
export default function AuthorThumb({ person, size = 120 }: { person: Person; size?: number }) {
  return (
    <a href={`#/people/${person.id}`} style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Avatar person={person} size={size} />
      <b>{person.name}</b>
    </a>
  );
}
