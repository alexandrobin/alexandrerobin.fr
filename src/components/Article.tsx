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

function renderLineWidget(source: string) {
  const template = document.createElement("template");
  template.innerHTML = source;
  const canvas = template.content.querySelector('canvas[data-chart="line"]');
  const labels = canvas?.getAttribute("data-labels")?.split(",").map(label => label.trim());
  const fields = canvas?.getAttribute("data-values")?.split(",");
  if (!labels || !fields || labels.length < 2 || labels.length !== fields.length ||
      labels.some(label => !label) || fields.some(field => !field.trim())) return null;

  const values = fields.map(Number);
  if (!values.every(Number.isFinite)) return null;
  const kpi = template.content.querySelector("[data-kpi]");
  const title = canvas?.getAttribute("aria-label") || kpi?.getAttribute("data-kpi") || "Line chart";
  return <LineChart labels={labels} values={values} title={title} heading={kpi?.getAttribute("data-kpi") || title} summary={kpi?.textContent} note={kpi?.getAttribute("data-note")} />;
}

function LineChart({ labels, values, title, heading, summary, note }: {
  labels: string[]; values: number[]; title: string; heading: string;
  summary?: string | null; note?: string | null;
}) {
  const [active, setActive] = useState<number | null>(null);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const y = (value: number) => 144 - (value - min) / (max - min || 1) * 124;
  const points = values.map((value, i) => `${64 + i / (values.length - 1) * 428},${y(value)}`);
  const step = 428 / (labels.length - 1);
  const x = (index: number) => 64 + step * index;
  return (
    <figure className="line-chart">
      <figcaption>{heading}<strong>{summary}</strong></figcaption>
      <svg viewBox="0 -22 520 198" width="100%" role="group" aria-label={title} onPointerLeave={() => setActive(null)}>
        {[...new Set([min, (min + max) / 2, max])].map(value => (
          <g key={value}>
            <line x1="64" x2="492" y1={y(value)} y2={y(value)} stroke="currentColor" opacity=".25" />
            <text x="58" y={y(value) + 4} textAnchor="end" fill="currentColor">{value.toLocaleString("en-US")}</text>
          </g>
        ))}
        <polygon points={`64,144 ${points.join(" ")} 492,144`} fill="var(--pine)" opacity=".08" />
        <polyline points={points.join(" ")} fill="none" stroke="var(--pine)" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="64" y="168" fill="currentColor">{labels[0]}</text>
        <text x="492" y="168" textAnchor="end" fill="currentColor">{labels.at(-1)}</text>
        {labels.map((label, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(values[i])} r={active === i ? 5 : 2.5} fill="var(--pine)" />
            <rect x={x(i) - step / 2} width={step} y="14" height="135" fill="transparent"
              tabIndex={0} role="img" aria-label={label + ": " + values[i].toLocaleString("en-US")}
              onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)}
              onFocus={() => setActive(i)} onBlur={() => setActive(null)} />
          </g>
        ))}
        {active !== null && (
          <g pointerEvents="none" aria-hidden="true">
            <line x1={x(active)} x2={x(active)} y1="8" y2={y(values[active]) - 5} stroke="var(--pine)" strokeDasharray="2 3" />
            <g transform={`translate(${Math.min(458, Math.max(62, x(active)))},-21)`}>
              <rect x="-62" width="124" height="27" rx="4" fill="var(--ink)" />
              <text y="18" textAnchor="middle" style={{ fill: "var(--paper)" }}>{labels[active]} · {values[active].toLocaleString("en-US")}</text>
            </g>
          </g>
        )}
      </svg>
      <small>{note}</small>
      <details>
        <summary>View chart data</summary>
        <table><tbody>{labels.map((label, i) => (
          <tr key={i}><th scope="row">{label}</th><td>{values[i].toLocaleString("en-US")}</td></tr>
        ))}</tbody></table>
      </details>
    </figure>
  );
}

function Article({
  kind = "article",
}: {
  kind?: string;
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

      if (className.split(/\s+/).includes("language-claudian-widget")) {
        const chart = renderLineWidget(codeString);
        if (chart) return chart;
      }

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
