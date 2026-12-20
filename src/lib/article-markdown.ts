import { Children, isValidElement, type ReactNode } from "react";

// Uses the same authored React tree as HTML; no second editorial copy to drift.
export function articleMarkdown(node: ReactNode, canonical: string): string {
  function walk(value: ReactNode): string {
    if (value == null || typeof value === "boolean") return "";
    if (typeof value === "string" || typeof value === "number") return String(value).replace(/\s+/g, " ");
    if (Array.isArray(value)) return value.map(walk).join("");
    if (!isValidElement(value)) return "";
    const p = value.props as { children?: ReactNode; href?: string; src?: string; alt?: string; videoId?: string; title?: string; dangerouslySetInnerHTML?: { __html: string } };
    if (value.props["aria-hidden"] === true || value.props["aria-hidden"] === "true") return "";
    const tag = typeof value.type === "string" ? value.type : "component";
    if (["script", "style", "svg", "nav"].includes(tag)) return "";
    // Preserve authored inline HTML (valid in Markdown) only where HTML itself
    // renders it. Never serialize arbitrary component props or schema scripts.
    const content = tag !== "component" && p.dangerouslySetInnerHTML
      ? p.dangerouslySetInnerHTML.__html
      : Children.toArray(p.children).map(walk).join("");
    if (p.href) return `[${content.trim()}](${new URL(p.href, canonical).href})`;
    if (p.videoId) return `\n\n[${p.title || "Watch video"}](https://www.youtube.com/watch?v=${p.videoId})\n\n`;
    if (p.src && !p.alt) return "";
    if (p.src) return `\n\n![${p.alt || ""}](${new URL(p.src, canonical).href})\n\n`;
    // Resolve pure authored server helpers. Never execute client references,
    // which can use hooks or require browser state (forms stay on HTML).
    if (typeof value.type === "function" && !("$$typeof" in value.type)) {
      const rendered = (value.type as (props: unknown) => ReactNode)(value.props);
      if (rendered != null) return walk(rendered);
    }
    if (/^h[1-6]$/.test(tag)) return `\n\n${"#".repeat(Number(tag[1]))} ${content.trim()}\n\n`;
    if (tag === "strong" || tag === "b") return `**${content.trim()}**`;
    if (tag === "em" || tag === "i") return `*${content.trim()}*`;
    if (tag === "summary" || tag === "caption" || tag === "dt" || tag === "figcaption") return "\n\n**" + content.trim() + "**\n\n";
    if (tag === "br") return "\n";
    if (tag === "li") return `\n- ${content.trim()}\n`;
    if (tag === "th" || tag === "td") return `${content.trim().replace(/\s+/g, " ").replace(/\|/g, "\\|")} | `;
    if (tag === "thead") {
      const first = Children.toArray(p.children).find(isValidElement);
      const count = first && isValidElement(first) ? Children.toArray((first.props as { children?: ReactNode }).children).filter(isValidElement).length : 1;
      return `${content.trim()}\n| ${Array(count).fill("---").join(" | ")} |\n`;
    }
    if (tag === "tr") return `| ${content.trim()}\n`;
    if (tag === "code") return `\`${content}\``;
    if (tag === "hr") return "\n\n---\n\n";
    if (tag === "component" && !p.children) return `\n\n[Open the interactive content on the article](${canonical})\n\n`;
    if (["p", "dd", "div", "section", "article", "aside", "ul", "ol", "table", "blockquote", "details"].includes(tag)) return `\n\n${content.trim()}\n\n`;
    return content;
  }
  return walk(node).replace(/\)\[/g, ") [").replace(/\)\(publisher\)/g, ") (publisher)").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
