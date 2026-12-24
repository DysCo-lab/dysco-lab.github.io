import { google, lab } from "../data/labData";
import { groupUrl } from "../lib/calendar";

export default function Join() {
  return (
    <div>
      <h1 className="section-title">Join and contact</h1>

      <h2 className="subsection-title">How to join</h2>
      <p>
        Admission to the PhD, M.Tech (RA/TA), and BTech programs at IIT Hyderabad is handled through
        the regular institute admission process. Please see the official pages for{" "}
        <a href="https://iith.ac.in/phdadmissions/" target="_blank" rel="noreferrer">
          PhD admissions
        </a>{" "}
        and{" "}
        <a href="https://iith.ac.in/pgadmissions/" target="_blank" rel="noreferrer">
          postgraduate admissions
        </a>
        , or the{" "}
        <a href="https://iith.ac.in/" target="_blank" rel="noreferrer">
          IIT Hyderabad website
        </a>
        , for application portals and deadlines.
      </p>
      <p>
        <b>Before or after you apply</b>, feel free to{" "}
        <a href={`mailto:${lab.piEmail}`}>email the PI</a> to introduce yourself. Please include your
        CV, a brief description of your research interests, and why you are interested in DysCo
        specifically.
      </p>

      <h2 className="subsection-title">Internships</h2>
      <p>
        The lab has run a 3-month internship programme for students and recent graduates in
        electrical and mechanical engineering, working on acoustics, drones, and advanced testing.
        The last call closed on 31 August 2026. Openings are posted on our{" "}
        <a href={lab.linkedin} target="_blank" rel="noreferrer">
          LinkedIn page
        </a>
        .
      </p>

      {google.mailingList && (
        <>
          <h2 className="subsection-title">Mailing list</h2>
          <p>
            To stay up to date on talks, meetings, and social events,{" "}
            <a href={groupUrl(google.mailingList)} target="_blank" rel="noreferrer">
              join the DysCo Google Group
            </a>
            .
          </p>
        </>
      )}

      <h2 className="subsection-title">Contact</h2>
      <address>
        {lab.address.map((line, i) => (
          <div key={line}>{i === 0 ? <b>{line}</b> : line}</div>
        ))}
        <div>
          {lab.room} (
          <a href={lab.mapsUrl} target="_blank" rel="noreferrer">
            map
          </a>
          )
        </div>
        <div style={{ marginTop: 10 }}>
          {lab.email && (
            <div>
              Lab email: <a href={`mailto:${lab.email}`}>{lab.email}</a>
            </div>
          )}
          <div>
            PI email: <a href={`mailto:${lab.piEmail}`}>{lab.piEmail}</a>
          </div>
          <div>
            PI office: {lab.piOffice}, <a href={`tel:${lab.piPhone.replace(/\s/g, "")}`}>{lab.piPhone}</a>
          </div>
          <div>
            LinkedIn:{" "}
            <a href={lab.linkedin} target="_blank" rel="noreferrer">
              {lab.linkedin.replace("https://www.", "")}
            </a>
          </div>
          <div>
            GitHub:{" "}
            <a href={lab.github} target="_blank" rel="noreferrer">
              {lab.github.replace("https://", "")}
            </a>
          </div>
        </div>
      </address>
    </div>
  );
}
