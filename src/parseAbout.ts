export function parseAbout(source: string) {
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
  return { intro, employers, roles, extras };
}
