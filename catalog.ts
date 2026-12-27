import { existsSync, readdirSync, readFileSync } from "node:fs";
import { readArticleMetadata } from "./src/articleMetadata.ts";

export function readCatalog() {
  const entries = [];
  for (const collection of ["article", "work", "lab"]) {
    const directory =
      collection === "article" ? "src/articles" : "src/" + collection;
    if (!existsSync(directory)) continue;
    for (const file of readdirSync(directory).filter((name) =>
      name.endsWith(".md"),
    )) {
      const raw = readFileSync(directory + "/" + file, "utf8");
      const meta = readArticleMetadata(raw);
      if (meta.status !== "published")
        throw new Error("Unpublished file in public collection: " + file);
      const slug = file.slice(0, -3);
      if (!/^[\w-]+$/.test(slug))
        throw new Error("Invalid public slug: " + slug);
      const minutes = Math.max(1, Math.ceil(raw.split(/\s+/).length / 220));
      entries.push({
        ...meta,
        collection,
        slug,
        minutes,
        href: "/" + collection + "/" + slug + "/",
      });
    }
  }
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}
