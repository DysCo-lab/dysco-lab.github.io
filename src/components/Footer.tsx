import { google, lab } from "../data/labData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <div>
            <a href={lab.institutionUrl} target="_blank" rel="noreferrer">
              <img
                className="footer-logo"
                src={lab.institutionLogo}
                alt={lab.institutionFull}
                width={900}
                height={268}
                loading="lazy"
              />
            </a>
          </div>
          <div>
            <div>{lab.longName}</div>
            <div>{lab.room}</div>
            <div>
              <a href={lab.departmentUrl} target="_blank" rel="noreferrer">
                {lab.department}
              </a>
            </div>
            <div>Kandi, Sangareddy, Telangana 502284, India</div>
          </div>
          <div>
            {lab.email && (
              <div>
                <a href={`mailto:${lab.email}`}>{lab.email}</a>
              </div>
            )}
            <div>
              PI: <a href={`mailto:${lab.piEmail}`}>{lab.piEmail}</a>
            </div>
            <div>
              <a href={lab.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              {" · "}
              <a href={lab.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {" · "}
              <a href={lab.mapsUrl} target="_blank" rel="noreferrer">
                Map
              </a>
              {google.mailingList && (
                <>
                  {" · "}
                  <a href={`mailto:${google.mailingList}`}>Mailing list</a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
