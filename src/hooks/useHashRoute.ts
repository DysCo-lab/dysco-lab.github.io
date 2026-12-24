import { useEffect, useState } from "react";

export type Route =
  | "home"
  | "research"
  | "project"
  | "people"
  | "person"
  | "publications"
  | "schedule"
  | "join"
  | "not-found";

const KNOWN: Record<string, Route> = {
  "": "home",
  research: "research",
  people: "people",
  publications: "publications",
  schedule: "schedule",
  join: "join",
};

export type ParsedRoute = {
  route: Route;
  param?: string; // project slug or person id
};

function parseHash(): ParsedRoute {
  let raw = window.location.hash.replace(/^#/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    // Malformed escape sequence: use the text as it is.
  }
  const path = raw.replace(/^\/+|\/+$/g, "");
  const detail = path.match(/^(project|people)\/(.+)$/);
  if (detail) {
    return { route: detail[1] === "project" ? "project" : "person", param: detail[2] };
  }
  return { route: Object.hasOwn(KNOWN, path) ? KNOWN[path] : "not-found" };
}

export function useHashRoute(): ParsedRoute {
  const [parsed, setParsed] = useState<ParsedRoute>(parseHash);

  useEffect(() => {
    const onChange = () => {
      setParsed(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return parsed;
}
