import fs from "node:fs";
import path from "node:path";
import { readCatalog } from "./catalog.ts";

const catalog = readCatalog();
const origin = "https://alexandrerobin.fr";
const shell = fs.readFileSync("dist/index.html", "utf8");
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const pages = [
  {
    href: "/",
    title: "Alexandre Robin",
    excerpt:
      "Associate Producer at Ubisoft Paris. Writing about digital products, video games and the tools I build.",
  },
  {
    href: "/insights/",
    title: "Insights",
    excerpt:
      "Articles by Alexandre Robin about building digital products and tools.",
  },
  {
    href: "/about/",
    title: "About",
    excerpt:
      "From consulting and enterprise software to video game production at Ubisoft Paris.",
  },
];
for (const kind of ["work", "lab"]) {
  if (catalog.some((entry) => entry.collection === kind))
    pages.push({
      href: "/" + kind + "/",
      title: kind === "work" ? "Work" : "Lab",
      excerpt:
        kind === "work"
          ? "Professional case studies."
          : "Projects and experiments.",
    });
}
pages.push(...catalog);
function canonical(href) {
  return origin + (href.startsWith("/article/") ? href.slice(0, -1) : href);
}
for (const page of pages) {
  const title =
    page.href === "/" ? page.title : page.title + " — Alexandre Robin";
  const url = canonical(page.href);
  const type = page.collection === "article" ? "Article" : "WebPage";
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    name: page.title,
    url,
    description: page.excerpt,
    datePublished: page.date,
    dateModified: page.updated || undefined,
    author: { "@type": "Person", name: "Alexandre Robin" },
  };
  const meta = [
    "<title>" + escape(title) + "</title>",
    '<link rel="canonical" href="' + url + '" />',
    '<meta name="description" content="' + escape(page.excerpt) + '" />',
    ...Object.entries({
      "og:title": title,
      "og:type": type === "Article" ? "article" : "website",
      "og:url": url,
      "og:description": page.excerpt,
      "og:image": page.image || origin + "/assets/website_main.png",
      "twitter:card": "summary_large_image",
    }).map(
      ([key, value]) =>
        '<meta property="' + key + '" content="' + escape(value) + '" />',
    ),
    '<script type="application/ld+json">' +
      JSON.stringify(schema).replaceAll("<", "\\u003c") +
      "</script>",
  ].join("\n");
  const dir = path.join("dist", page.href);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "index.html"),
    shell.replace("<title>Alexandre Robin</title>", () => meta),
  );
}
fs.writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map((p) => "<url><loc>" + canonical(p.href) + "</loc></url>")
      .join("") +
    "</urlset>",
);
fs.writeFileSync(
  "dist/feed.xml",
  '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Alexandre Robin — Insights</title><link>' +
    origin +
    "/insights/</link><description>Selected writing by Alexandre Robin</description>" +
    catalog
      .filter((p) => p.collection === "article")
      .map(
        (p) =>
          "<item><title>" +
          escape(p.title) +
          "</title><link>" +
          canonical(p.href) +
          "</link><guid>" +
          canonical(p.href) +
          "</guid><description>" +
          escape(p.excerpt) +
          "</description><pubDate>" +
          new Date(p.date).toUTCString() +
          "</pubDate></item>",
      )
      .join("") +
    "</channel></rss>",
);
