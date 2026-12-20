import { Children, cloneElement, isValidElement, type ReactNode } from "react";

// The editorial articles use a single wrapper of headings and paragraphs.
// Preserve existing anchors and only index plain, top-level section titles.
export default function ArticleContents({ content }: { content: ReactNode }) {
  if (!isValidElement<{ children: ReactNode }>(content) || content.type !== "div") return <>{content}</>;
  const sections: { id: string; title: string }[] = [];
  const body = Children.map(content.props.children, child => {
    if (!isValidElement<{ children: ReactNode; id?: string }>(child) ||
        child.type !== "h2" || typeof child.props.children !== "string") return child;
    const id = child.props.id || "guide-section-" + (sections.length + 1);
    sections.push({ id, title: child.props.children });
    return cloneElement(child, { id });
  });
  if (sections.length < 5) return <>{content}</>;
  return <>
    <nav aria-label="Article contents" className="mb-8 rounded-xl bg-[#eef5ed] p-5 text-[#0d3023] sm:p-7">
      <details>
        <summary className="cursor-pointer py-2 text-lg font-bold underline underline-offset-4">Jump to a section ({sections.length})</summary>
        <div className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {sections.map(s=><a key={s.id} href={"#"+s.id} className="border-t border-green-900/20 py-3 text-base font-semibold underline">{s.title}</a>)}
        </div>
      </details>
    </nav>
    <div className="[&_h2]:scroll-mt-36">{cloneElement(content, {}, body)}</div>
  </>;
}
