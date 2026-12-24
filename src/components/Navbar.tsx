import { useState } from "react";
import type { Route } from "../hooks/useHashRoute";
import { lab, logo } from "../data/labData";

const NAV: { label: string; href: string; routes: Route[] }[] = [
  { label: "Home", href: "#/", routes: ["home"] },
  { label: "Research", href: "#/research", routes: ["research", "project"] },
  { label: "People", href: "#/people", routes: ["people", "person"] },
  { label: "Publications", href: "#/publications", routes: ["publications"] },
  { label: "Schedule", href: "#/schedule", routes: ["schedule"] },
  { label: "Join / Contact", href: "#/join", routes: ["join"] },
];

export default function Navbar({ current }: { current: Route }) {
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <header className="topnav">
      <div className="topnav-inner">
        <div className="topnav-banner">
          <div className="topnav-brand">
            <a href="#/" className="topnav-logo" aria-label={`${lab.shortName} home`}>
              {logo.useImage && !logoFailed ? (
                <img src={logo.imageSrc} alt="" onError={() => setLogoFailed(true)} />
              ) : (
                <span className="topnav-logo-text">DysCo</span>
              )}
            </a>
            <a href="#/">
              <div className="topnav-title">{lab.longName}</div>
              <div className="topnav-subtitle">{lab.institutionFull}</div>
            </a>
          </div>

          <a className="topnav-institute" href={lab.institutionUrl} target="_blank" rel="noreferrer">
            <img src={lab.institutionEmblem} alt={lab.institutionFull} />
          </a>
        </div>

        <nav aria-label="Main">
          <ul className="topnav-links">
            {NAV.map((n) => {
              const active = n.routes.includes(current);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={active ? "active" : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
