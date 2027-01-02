import articles from "./buyer-articles.json";
import { foundation } from "./ai-scope";
import type { Post } from "./blog-content";

const display = (line: string) => line.replaceAll("{price}", foundation.price);

export const buyerCards = articles.map(({ slug, title, description }) => ({
  slug, title, excerpt: description, date: "January 1, 2027", category: "AI Search", readTime: "2 min read",
}));

export const buyerPosts: Record<string, Post> = Object.fromEntries(articles.map(({ slug, title, description, body, links, modifiedDateISO }, index) => {
  const { date, category, readTime } = buyerCards[index];
  const post: Post = {
    title, searchTitle: articles[index].searchTitle, description, date, category, readTime, dateISO: "2027-01-01", modifiedDateISO,
    modifiedDate: modifiedDateISO && new Date(modifiedDateISO).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }),
    content: <>
      {body.map((block, i) => {
        const heading = block[0].startsWith("## ");
        const lines = heading ? block.slice(1) : block;
        return <div key={i}>
          {heading && <h2>{block[0].slice(3)}</h2>}
          {lines[0]?.startsWith("1. ") ? <ol>{lines.map(line =>
            <li key={line}>{display(line.replace(/^\d+\. /, ""))}</li>
          )}</ol> : lines.map(line => <p key={line}>{display(line)}</p>)}
        </div>;
      })}
      <ul>{links.map(({ href, text }) => <li key={href}><a href={href}>{text}</a></li>)}</ul>
    </>,
  };
  return [slug, post];
}));
