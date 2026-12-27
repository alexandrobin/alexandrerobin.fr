import {
  isValidElement,
  type ComponentProps,
  useState,
  useEffect,
} from "react";
import { useParams } from "react-router";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function Article({
  kind = "article",
  about,
}: {
  kind?: string;
  about?: string;
}) {
  const { slug } = useParams<{ slug: string }>();
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const markdownFiles = import.meta.glob(
          "/src/{articles,work,lab}/*.md",
          { query: "?raw", import: "default" },
        );
        const path = `/src/${kind === "article" ? "articles" : kind}/${slug}.md`;
        const importFn = markdownFiles[path];
        if (importFn) {
          const rawContent = (await importFn()) as string;
          setContent(rawContent.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ""));
        } else {
          setContent("Article not found");
        }
      } catch (error) {
        console.error("Error loading article:", error);
        setContent("Error loading article");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadArticle();
    }
  }, [slug, kind]);

  const headings = [...content.matchAll(/^(#{2,4}) (.+)$/gm)].map((match) => ({
    id: "section-" + match.index,
    label: match[2].replace(/[*_`]/g, ""),
  }));
  const components: Partial<Components> = {
    h2: ({ node, children }) => (
      <h2 id={"section-" + node?.position?.start.offset}>{children}</h2>
    ),
    h3: ({ node, children }) => (
      <h3 id={"section-" + node?.position?.start.offset}>{children}</h3>
    ),
    h4: ({ node, children }) => (
      <h4 id={"section-" + node?.position?.start.offset}>{children}</h4>
    ),
    h1: ({ children }) => (
      <>
        <h1>{children}</h1>
        {headings.length >= 5 && (
          <details>
            <summary>Contents</summary>
            <ul>
              {headings.map((h) => (
                <li key={h.id}>
                  <a href={"#" + h.id}>{h.label}</a>
                </li>
              ))}
            </ul>
          </details>
        )}
      </>
    ),
    // Handle block code via <pre> so inline spans never get misclassified
    pre: (preProps) => {
      const child = Array.isArray(preProps.children)
        ? preProps.children[0]
        : preProps.children;
      const codeProps = isValidElement<ComponentProps<"code">>(child)
        ? child.props
        : undefined;
      const className = codeProps?.className || "";
      const codeString = String(codeProps?.children ?? "").replace(/\n$/, "");
      const match = /language-(\w+)/.exec(className);

      if (match) {
        return (
          <SyntaxHighlighter style={oneDark} language={match[1]} PreTag="div">
            {codeString}
          </SyntaxHighlighter>
        );
      }
      return (
        <pre className="md-codeblock">
          <code className={className}>{codeString}</code>
        </pre>
      );
    },
    // Inline code spans only
    code: (props) => {
      const { className, children } = props;
      return (
        <code className={`md-inline-code ${className ?? ""}`}>{children}</code>
      );
    },
    blockquote: (props) => (
      <blockquote className="custom-blockquote" {...props} />
    ),
  };

  if (about)
    return (
      <article className="article">
        <h1>About</h1>
        <ReactMarkdown>{about}</ReactMarkdown>
      </article>
    );
  if (loading) return <p>Loading…</p>;
  const entry = __CATALOG__.find(
    (item) => item.collection === kind && item.slug === slug,
  );
  const index = kind === "article" ? "insights" : kind;
  const related = __CATALOG__.filter(
    (item) =>
      item !== entry &&
      item.topics.some((topic) => entry?.topics.includes(topic)),
  );
  return (
    <article className="article">
      <a href={"/" + index + "/"}>← All {index}</a>
      {entry && (
        <p>
          <small>
            {entry.date} · {entry.minutes} min read
            {entry.updated && " · Updated " + entry.updated}
          </small>
        </p>
      )}
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
      {related.length > 0 && (
        <aside>
          <h2>Related writing</h2>
          {related.map((item) => (
            <p key={item.href}>
              <a href={item.href}>{item.title}</a>
            </p>
          ))}
        </aside>
      )}
    </article>
  );
}

export default Article;
