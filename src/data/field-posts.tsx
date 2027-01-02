import type { Post } from "./blog-content";
import lessons from "./field-guides.json";

export const fieldCards = lessons.map(({slug,title,description}) => ({
  slug, title, excerpt: description, category: "AI Search", date: "January 1, 2027", readTime: "2 min read",
}));

export const fieldPosts: Record<string, Post> = Object.fromEntries(lessons.map(({slug,description,start,blocks}, i) => {
  const next = lessons[(i+1) % lessons.length];
  const hub = "/resources/ai-search-workbook";
  const post: Post = {
    ...fieldCards[i], description, dateISO: "2027-01-01",
    content: <>
      <p className="text-sm font-bold text-green-800">
        <a className="underline" href={hub}>AI search field guides</a> · Lesson {i+1} of 6
      </p>
      {blocks.map((text,j) => {
        if (text.startsWith("## ")) return <h2 key={j}>{text.slice(3)}</h2>;
        if (text.startsWith("1. ")) return <ol key={j}>{text.split("\n").map(line =>
          <li key={line}>{line.slice(3)}</li>)}</ol>;
        return <p key={j}>{text}</p>;
      })}
      <aside className="mt-8 rounded-2xl border border-green-800/20 bg-[#eff5ee] p-6">
        <strong className="text-xl text-green-950">Try this with a job from your own service area</strong>
        <p className="mt-2">Use worksheet {i+1} in the free AI Search Field Guide. Save your answers in the fillable PDF and share them with your team.</p>
        <a className="btn btn-dark" href={hub+"?lesson="+(i+1)+"#workbook"}>Get all six worksheets</a>
      </aside>
      <p className="mt-6">From <a className="text-green-800 underline" href={"https://youtu.be/-T6vXB1k9JE?t="+start}>A Chat with Chat with Dmitry Dragilev at {Math.floor(start/60)}:{String(start%60).padStart(2,"0")}</a>. Episode release January 4, 2027. Exercises by Sequoia GEO.</p>
      <p>{i===5 ? "Return to lesson one" : "Next lesson"} · <a className="text-green-800 underline" href={"/blog/"+next.slug}>{next.title}</a></p>
    </>,
  };
  return [slug,post];
}));
