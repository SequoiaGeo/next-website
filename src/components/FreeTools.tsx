import Link from "next/link";

const tools = [
  {
    title: "Marketing Leak Calculator",
    body: "Enter your monthly spend, inbound calls, and booking rate. See exactly how much revenue is leaking versus what the same budget could produce.",
    href: "/marketing-leak-calculator",
    cta: "Calculate your leak",
  },
  {
    title: "Home Service Marketing Scorecard",
    body: "Request a hand-reviewed scorecard covering positioning, website conversion, SEO, content, local identity, reputation, and distribution, with the five corrections that deserve attention first.",
    href: "/audit",
    cta: "Request the scorecard",
  },
  {
    title: "Free AI Search Snapshot",
    body: "See what ChatGPT, Google AI, Gemini, and other AI search products can verify about your business, and where the public record about your company conflicts.",
    href: "/ai-search-assessment",
    cta: "Get the free Snapshot",
  },
];

export default function FreeTools() {
  return (
    <section className="bg-[#1A5C3A] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Free tools: check your own numbers first
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C8EDD2]/80">
            Three free checks we built for home service companies. Run them before you hire
            anyone, including us.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.href} className="flex flex-col rounded-2xl bg-[#0D2318] p-7">
              <h3 className="text-base font-bold text-white">{tool.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#C8EDD2]/75">{tool.body}</p>
              <Link
                href={tool.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4"
              >
                {tool.cta}
                <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
