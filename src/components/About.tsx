import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import source from "../pages/about.md?raw";
import "./About.css";

const [intro, ...sections] = source.replaceAll("\r\n", "\n").split(/^## /m);
const employers = sections
  .filter((section) => section.includes("\n### "))
  .map((section) => {
    const [name, ...chapters] = section.split(/^### /m);
    const roles = chapters.map((chapter) => {
      const [title, metadata, ...body] = chapter.split("\n");
      const [period, position, id] = metadata.split(" | ");
      return { title, period, position, id, body: body.join("\n") };
    });
    return { name: name.trim(), roles };
  });
const roles = employers.flatMap((company) => company.roles);
const extras = sections
  .filter((section) => !section.includes("\n### "))
  .map((section) => {
    const [title, ...body] = section.split("\n");
    return {
      id: title.toLowerCase().replaceAll(" ", "-"),
      title,
      body: body.join("\n"),
    };
  });
const links = [{ id: "experience", title: "Experience" }, ...extras];

export default function About() {
  const [expanded, setExpanded] = useState([roles[0].id]);
  const [active, setActive] = useState("experience");
  const all = expanded.length === roles.length;

  useEffect(() => {
    function followAnchor() {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      if (roles.some((role) => role.id === id)) {
        setExpanded((previous) =>
          previous.includes(id) ? previous : [...previous, id],
        );
      }
      requestAnimationFrame(() => target.scrollIntoView());
    }
    function onScroll() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = links.filter(
        (link) =>
          document.getElementById(link.id)!.getBoundingClientRect().top <= 100,
      );
      setActive(
        atEnd
          ? links[links.length - 1].id
          : (current.at(-1)?.id ?? "experience"),
      );
    }
    followAnchor();
    onScroll();
    window.addEventListener("hashchange", followAnchor);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("hashchange", followAnchor);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <article className="cv">
      <div className="cv-intro">
        <h1>About</h1>
        <p>{intro}</p>
      </div>
      <div className="cv-layout">
        <nav aria-label="About sections">
          {links.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.title}
            </a>
          ))}
          <a href="https://www.linkedin.com/in/robinalexandre/">LinkedIn ↗</a>
        </nav>
        <div>
          <section id="experience">
            <button
              className="expand"
              onClick={() =>
                setExpanded(all ? [] : roles.map((role) => role.id))
              }
            >
              {all ? "Collapse all" : "Expand all"}
            </button>
            {employers.map((company) => (
              <div key={company.name}>
                <h2>{company.name}</h2>
                {company.roles.map((role) => {
                  const open = expanded.includes(role.id);
                  return (
                    <div key={role.id} id={role.id} className="chapter">
                      <h3>
                        <button
                          aria-expanded={open}
                          aria-controls={role.id + "-text"}
                          onClick={() =>
                            setExpanded(
                              open
                                ? expanded.filter((id) => id !== role.id)
                                : [...expanded, role.id],
                            )
                          }
                        >
                          <span>{role.period}</span>
                          <span>
                            {role.title}
                            <small>{role.position}</small>
                          </span>
                          <span aria-hidden="true">{open ? "−" : "+"}</span>
                        </button>
                      </h3>
                      <div
                        className="chapter-body"
                        id={role.id + "-text"}
                        hidden={!open}
                      >
                        <ReactMarkdown>{role.body}</ReactMarkdown>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </section>
          {extras.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              <ReactMarkdown>{section.body}</ReactMarkdown>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
