import { BrowserRouter, Routes, Route } from "react-router";
import { lazy, Suspense, useState } from "react";
import App, { Collection } from "./App";
import about from "./pages/about.md?raw";

const Reader = lazy(() => import("./components/Article"));
const optional = ["work", "lab"].filter((kind) =>
  __CATALOG__.some((entry) => entry.collection === kind),
);

export default function SiteRoutes() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    () => getComputedStyle(document.documentElement).colorScheme === "dark",
  );
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Storage is optional. */
    }
    setDark(!dark);
  }
  return (
    <BrowserRouter>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <a className="mark" href="/" aria-label="Alexandre Robin, home">
          AR
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          Menu ☰
        </button>
        <nav id="navigation" data-open={open}>
          {optional.map((kind) => (
            <a href={"/" + kind + "/"} key={kind}>
              {kind === "work" ? "Work" : "Lab"}
            </a>
          ))}
          <a href="/insights/">Insights</a>
          <a href="/about/">About</a>
          <button
            onClick={toggleTheme}
            aria-label="Dark theme"
            aria-pressed={dark}
          >
            {dark ? "☾" : "☼"}
          </button>
        </nav>
      </header>
      <main id="content">
        <Suspense fallback={<p>Loading…</p>}>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/insights" element={<Collection kind="article" />} />
            <Route path="/about" element={<Reader about={about} />} />
            {["article", ...optional].map((kind) => (
              <Route
                key={kind}
                path={"/" + kind + "/:slug"}
                element={<Reader kind={kind} />}
              />
            ))}
            {optional.map((kind) => (
              <Route
                key={kind}
                path={"/" + kind}
                element={<Collection kind={kind} />}
              />
            ))}
            <Route
              path="*"
              element={
                <>
                  <h1>Page not found</h1>
                  <a href="/">Return home</a>
                </>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <a href="mailto:hello@alexandrerobin.fr">Contact</a>
        <div>
          <a href="/feed.xml">RSS</a>
          <a href="https://github.com/alexandrobin">GitHub</a>
          <a href="https://www.linkedin.com/in/robinalexandre/">LinkedIn</a>
        </div>
      </footer>
    </BrowserRouter>
  );
}
