import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useHashRoute, type ParsedRoute } from "./hooks/useHashRoute";
import { findProject, lab, people } from "./data/labData";

import Home from "./pages/Home";
import Research from "./pages/Research";
import People from "./pages/People";
import PersonDetail from "./pages/PersonDetail";
import Publications from "./pages/Publications";
import Schedule from "./pages/Schedule";
import Join from "./pages/Join";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

function renderPage({ route, param = "" }: ParsedRoute) {
  switch (route) {
    case "home":
      return <Home />;
    case "research":
      return <Research />;
    case "project": {
      const project = findProject(param);
      return project ? <ProjectDetail key={project.slug} project={project} /> : <NotFound />;
    }
    case "people":
      return <People />;
    case "person": {
      const person = people.find((p) => p.id === param);
      return person ? <PersonDetail key={person.id} person={person} /> : <NotFound />;
    }
    case "publications":
      return <Publications />;
    case "schedule":
      return <Schedule />;
    case "join":
      return <Join />;
    case "not-found":
      return <NotFound />;
  }
}

function pageTitle({ route, param = "" }: ParsedRoute): string {
  const site = `${lab.shortName}, ${lab.institution}`;
  const names: Partial<Record<ParsedRoute["route"], string | undefined>> = {
    research: "Research",
    project: findProject(param)?.title,
    people: "People",
    person: people.find((p) => p.id === param)?.name,
    publications: "Publications",
    schedule: "Schedule",
    join: "Join / Contact",
  };
  if (route === "home") return `${lab.shortName} | ${lab.longName}, ${lab.institution}`;
  return `${names[route] ?? "Page not found"} | ${site}`;
}

export default function App() {
  const parsed = useHashRoute();

  useEffect(() => {
    document.title = pageTitle(parsed);
  }, [parsed]);

  return (
    <div className="page-wrapper">
      <Navbar current={parsed.route} />
      <main className="main">{renderPage(parsed)}</main>
      <Footer />
    </div>
  );
}
