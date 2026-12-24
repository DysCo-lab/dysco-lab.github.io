import { people, peopleGroups } from "../data/labData";
import Avatar from "../components/Avatar";

export default function People() {
  return (
    <div>
      <h1 className="sr-only">People</h1>
      {peopleGroups.map((g) => {
        const members = people.filter((p) => g.roles.includes(p.role));
        if (members.length === 0) return null;
        return (
          <section key={g.label}>
            <h2 className="section-title">{g.label}</h2>
            {g.isAlumni ? (
              <ul className="plain-list">
                {members.map((a) => {
                  const position = [a.positionAtDysCo, a.nextPosition].filter(Boolean).join("; now ");
                  return (
                    <li key={a.id}>
                      <a href={`#/people/${a.id}`}>{a.name}</a>
                      {position && <span>, {position}</span>}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="people-grid">
                {members.map((p) => (
                  <a className="person" key={p.id} href={`#/people/${p.id}`}>
                    <Avatar person={p} />
                    {p.name}
                  </a>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
