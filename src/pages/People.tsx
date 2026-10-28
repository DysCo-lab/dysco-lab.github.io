import { getProfileUrl, people, peopleGroups } from "../data/labData";
import Avatar from "../components/Avatar";

export default function People() {
  return (
    <div>
      {peopleGroups.map((g) => {
        const members = people.filter((p) => g.roles.includes(p.role));
        if (members.length === 0 && !g.isAlumni) return null;
        return (
          <section key={g.label}>
            <div className="section-title">{g.label}</div>
            {g.isAlumni ? (
              <ul className="alumni-list">
                {members.map((a) => {
                  const profileUrl = getProfileUrl(a);
                  return (
                    <li key={a.id}>
                      {profileUrl ? (
                        <a href={profileUrl} target="_blank" rel="noreferrer">
                          {a.name}
                        </a>
                      ) : (
                        <span>{a.name}</span>
                      )}
                      {(a.positionAtDysCo || a.nextPosition) && (
                        <span>
                          {" - "}
                          {[a.positionAtDysCo, a.nextPosition]
                            .filter(Boolean)
                            .join(" - ")}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="people-grid">
                {members.map((p) => {
                  const profileUrl = getProfileUrl(p);
                  const cardContent = (
                    <>
                      <Avatar person={p} size={90} circle />
                      <div className="p-name">{p.name}</div>
                      {g.showTopic && p.topic && (
                        <div className="p-topic">{p.topic}</div>
                      )}
                    </>
                  );
                  return (
                    <div className="person" key={p.id}>
                      {profileUrl ? (
                        <a
                          href={profileUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={p.topic}
                          style={{ textDecoration: "none", color: "inherit" }}
                        >
                          {cardContent}
                        </a>
                      ) : (
                        <div title={p.topic}>{cardContent}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
