import AgencyTable, { sequoia, type ComparisonEntry } from "@/components/AgencyTable";
import AgencyGuides from "@/components/AgencyGuides";
import FaqJsonLd from "@/components/FaqJsonLd";
import Link from "next/link";

const title = "Best Garage Door Marketing Agencies in 2027";
const path = "/best-garage-door-marketing-agencies";
const description = "Compare 10 providers for garage door repair calls, installation estimates and AI search. Check fees, ad budgets and what you keep if you leave.";
export const metadata = {
  other: { "dcterms.modified": "2026-12-30" },
  title, description,
  alternates: { canonical: "https://www.sequoiageo.com" + path },
  openGraph: { type: "article", title, description, url: "https://www.sequoiageo.com" + path },
};

const entries: ComparisonEntry[] = [
  {
    name: "Blue Grid Media", category: "Repair calls and paid search",
    fit: "Shops that want separate Google Ads campaigns for repairs, installations and commercial work.",
    price: "$795/month management up to $10,000 in ad spend. At least $2,500/month in ads, plus $750 setup.",
    term: "Month to month. Confirm the notice period.",
    source: "https://bluegridmedia.com/garage-door-marketing-agency",
    ask: "What happens to my repair campaigns when the last available technician gets booked?",
    notes: ["At the minimum ad budget, management and media total $3,295 a month before setup. Ask how charges change above $10,000 in ad spend."],
  },
  {
    name: "Garage Door Marketers", category: "Repair calls and paid search",
    fit: "An owner who wants a garage door specialist to coordinate ads, local search and missed calls.",
    price: "Starter $1,495/month plus $995 setup. Confirm the separate media budget.",
    term: "Month to month or three months with setup waived.",
    source: "https://garagedoormarketers.com/pricing",
    ask: "If a homeowner calls after hours about a stuck door, who confirms the appointment?",
    notes: ["Ask which phone numbers, website files and reporting accounts transfer when you leave. Request the conditions for any setup waiver in writing."],
  },
  {
    name: "BaaDigi", category: "Website, local search and broader marketing",
    fit: "Local businesses comparing a general marketing package with trade specialists.",
    price: "Confirm the current package and setup cost.",
    term: "Confirm cancellation and handoff terms.",
    source: "https://baadigi.com/pricing",
    ask: "Can you show a service page for spring repair and another for a planned installation?",
    notes: ["Ask which local pages are included and whether reporting separates repair requests from replacement estimates."],
  },
  {
    name: "Bear North Digital", category: "Website, local search and broader marketing",
    fit: "Contractors deciding whether to start with Google or Meta.",
    price: "Trailhead $1,750/month. No setup fee. Confirm media spend.",
    term: "Month to month.",
    source: "https://bearnorthdigital.com/pricing",
    ask: "Which channel would you use first if I need more installation estimates, and why?",
    notes: ["Ask how the plan changes when you add a second channel and who keeps the landing pages."],
  },
  {
    name: "Built-Right Digital", category: "Website, local search and broader marketing",
    fit: "Shops comparing individual services with a website and ongoing marketing.",
    price: "Published starting figure of $499/month. Get a scope-specific quote.",
    term: "Full service is month to month. Check website payments separately.",
    source: "https://builtrightdigital.com/pricing",
    ask: "If I cancel the marketing after three months, what will I still owe for the site?",
    notes: ["Request separate totals for building the website, ongoing work and advertising. Check when you can move the site to another host."],
  },
  {
    name: "Scorpion", category: "Website, local search and broader marketing",
    fit: "Owners considering a longer agreement with a marketing platform.",
    price: "The FAQ cites $699/month for some services. Ask for the complete package price.",
    term: "Partnerships start at 12 months. Advertising spend is adjustable.",
    source: "https://www.scorpion.co/faq/",
    ask: "What would another developer need to rebuild if we changed platforms?",
    notes: ["Ask for an export example, a list of website assets that transfer and the cost of moving to another platform."],
  },
  {
    name: "WebFX", category: "Website, local search and broader marketing",
    fit: "Commercial door installers seeking bids from facilities teams and property managers.",
    price: "Request a commercial door proposal.",
    term: "Confirm term and exit costs.",
    source: "https://www.webfx.com/industries/home-services/garage-door",
    ask: "Can your report distinguish a warehouse door bid from a residential opener repair?",
    notes: ["Ask how submitted bids and scheduled walkthroughs appear separately and how repeat contacts are handled."],
  },
  {
    name: "Perceptric", category: "AI search and content",
    fit: "Companies with an internal team to review and implement search content.",
    price: "Monthly SEO and GEO plans from $2,000.",
    term: "Pause option advertised. Check the cancellation terms.",
    source: "https://perceptric.com/pricing",
    ask: "Who checks local service details before a page goes live?",
    notes: ["Ask for an example covering a real service area, the models checked and the questions used in reporting."],
  },
  {
    name: "Rival Digital", category: "AI search and content",
    fit: "Owners evaluating combined search optimization and AI visibility work.",
    price: "Search and AI Optimization from $1,750/month.",
    term: "Request the minimum term and notice period.",
    source: "https://rivaldigital.com/pricing",
    ask: "How would you measure new door searches separately from emergency repair searches?",
    notes: ["Ask whether local search work, reporting and website changes are included in your quoted scope."],
  },
  {
    ...sequoia, category: "AI search and content",
    fit: "Owners who want a local comparison of AI answers for repair and installation questions.",
    notes: ["Sequoia has no published garage door client study. Ask to see the questions and source records for your market before deciding.", ...sequoia.notes],
  },
];

const faqs = [
  { question: "How much should I budget for garage door marketing?", answer: "Compare the management fee, setup, ad spend and website payments separately. For example, Blue Grid Media’s $795 monthly fee plus its $2,500 minimum media budget totals $3,295 a month before setup. Other plans cover different work." },
  { question: "Which provider specializes in garage doors?", answer: "Garage Door Marketers focuses on the trade. Ask who will take responsibility for your website, ads and after-hours calls, and which accounts you control." },
  { question: "How do I compare repair calls with installation leads?", answer: "Track a repair inquiry through dispatch and completion. Track a new door inquiry through the estimate, approval and installation. Count a repeat call about the same issue once." },
  { question: "What should I keep if I change agencies?", answer: "Get written terms for your domain, website files, business profile, phone numbers, ad accounts and customer records. Ask what still needs to be paid and which features depend on the provider’s platform." },
  { question: "How do I check an agency’s AI search work?", answer: "Ask for the exact homeowner questions, city, dates, platforms and original answers. Compare which companies appeared and which sources were cited. Check inquiries and bookings separately." },
  { question: "What should I check before signing a contract?", answer: "Ask for a dated example of the final invoice if you give notice after one month. Include setup charges, outstanding website payments, advertising and any required notice period." },
];

export default function Guide() {
  return <>
    <AgencyTable keys={entries} title={title} path={path}
      question="Do you need more spring repairs this week or more installation estimates next month?"
      description={description}
      tip="Give each agency two test calls. One homeowner’s car is trapped behind a stuck door. Another wants a new insulated door. Ask who answers, how each job is scheduled and where the result appears in the report." />
    <FaqJsonLd faqs={faqs} />
    <section className="mx-auto max-w-4xl px-5 py-10 text-[#0d2318]">
      <h2 className="font-serif text-3xl font-bold">Questions before you sign</h2>
      {faqs.map(faq => <details key={faq.question} className="mt-4 rounded-xl border border-[#c9d9ce] p-4">
        <summary className="cursor-pointer font-semibold">{faq.question}</summary>
        <p className="mt-3 leading-7">{faq.answer}</p>
      </details>)}
      <nav aria-label="Related comparisons" className="mt-7 flex flex-wrap gap-5 font-semibold text-[#14502f] underline underline-offset-4">
        <Link href="/best-hvac-marketing-agencies">HVAC agencies</Link>
        <Link href="/best-plumbing-marketing-agencies">Plumbing agencies</Link>
        <Link href="/best-roofing-marketing-agencies">Roofing agencies</Link>
        <Link href="/best-ai-seo-agencies-home-services">AI search agencies</Link>
        <Link href="/best-ai-visibility-tools-home-services">AI visibility tools</Link>
        <Link href="/lsa-guide">Local Services Ads guide</Link>
      </nav>
    </section>
    <AgencyGuides />
  </>;
}
