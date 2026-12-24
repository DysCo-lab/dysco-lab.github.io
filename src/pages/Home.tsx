import { lab, news, projects, type NewsItem } from "../data/labData";
import { formatDate } from "../lib/dates";
import ImageSlider from "../components/ImageSlider";
import ProjectCard from "../components/ProjectCard";

const RECENT = 6; // the rest folds under "Older news"
const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date));

function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="news-list">
      {items.map((n) => (
        <li key={n.date + n.text}>
          <time dateTime={n.date}>{formatDate(n.date)}</time>
          <span>
            {n.text}
            {n.url && (
              <>
                {" "}
                <a href={n.url} target="_blank" rel="noreferrer">
                  More
                </a>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div>
      <h1 className="sr-only">
        {lab.longName}, {lab.institution}
      </h1>
      <p>
        The <b>{lab.longName}</b> is part of the {lab.department} at the {lab.institutionFull}. We
        study how engineering systems behave over time and how to control them. Our main subjects are
        thermoacoustic instabilities in combustors, unsteady fluid flows, and robots inspired by
        animals. Start-ups incubated in the lab work on autonomous multirotor vehicles and reusable
        launch vehicles.
      </p>

      <ImageSlider />

      <h2 className="section-title">Research</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <h2 className="section-title">News</h2>
      <NewsList items={sortedNews.slice(0, RECENT)} />
      {sortedNews.length > RECENT && (
        <details className="older-news">
          <summary>Older news</summary>
          <NewsList items={sortedNews.slice(RECENT)} />
        </details>
      )}
    </div>
  );
}
