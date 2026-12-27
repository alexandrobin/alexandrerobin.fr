import { useState } from "react";
import intro from "./pages/home.md?raw";
import "./App.css";

export function Entries({
  entries,
  compact = false,
}: {
  entries: Entry[];
  compact?: boolean;
}) {
  return (
    <ul className="entries">
      {entries.map((entry) => (
        <li key={entry.href}>
          <a href={entry.href}>
            {compact && entry.shortTitle ? entry.shortTitle : entry.title}
          </a>
          <time dateTime={entry.date}>
            {compact ? entry.date.slice(0, 4) : entry.date}
          </time>
          {!compact && (
            <p>
              {entry.excerpt} <small>{entry.minutes} min read</small>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Collection({ kind }: { kind: string }) {
  const [topic, setTopic] = useState("");
  const entries = __CATALOG__.filter((entry) => entry.collection === kind);
  const topics = [...new Set(entries.flatMap((entry) => entry.topics))];
  return (
    <>
      <h1>
        {kind === "article" ? "Insights" : kind === "work" ? "Work" : "Lab"}
      </h1>
      {topics.length > 0 && (
        <label>
          Topic{" "}
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">All topics</option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      )}
      <Entries
        entries={entries.filter((e) => !topic || e.topics.includes(topic))}
      />
      {kind === "lab" && (
        <a href="https://codepen.io/collection/Baxrbe">
          Early coding exercises on CodePen ↗
        </a>
      )}
    </>
  );
}

export default function App() {
  // Stable sort preserves the catalog's newest-first order for ties.
  const picks = __CATALOG__
    .filter((entry) => entry.collection === "article" && entry.featured)
    .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity))
    .slice(0, 4);
  return (
    <>
      <section className="intro">
        <h1>
          Alexandre <i>Robin</i>
        </h1>
        <p className="role">Associate Producer at Ubisoft Paris</p>
        <p className="lede">{intro.trim()}</p>
        <a className="action" href="/insights/">
          Read my writing ↗
        </a>
      </section>
      {picks.length > 0 && (
        <section className="selected">
          <h2>Selected writing</h2>
          <Entries compact entries={picks} />
        </section>
      )}
    </>
  );
}
