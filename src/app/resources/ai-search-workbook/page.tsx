import lessons from "@/data/field-guides.json";
import WorkbookForm from "./workbook-form";

export const metadata = {
  title: "Free AI Search Workbook for Contractors | Sequoia GEO",
  description: "Use six fillable worksheets to audit AI answers, improve one service page and track qualified calls and booked jobs.",
  alternates: {canonical: "https://www.sequoiageo.com/resources/ai-search-workbook"},
};

export default function Workbook() {
  return <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 text-[#103B32]">
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <a className="text-sm font-bold underline" href="/resources">Contractor resources</a>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">Find the gaps in AI search for your service area</h1>
        <p className="mt-6 text-xl leading-relaxed">A Las Vegas HVAC search cited a Louisiana company. What do homeowners in your market see when they ask who to call?</p>
        <p className="mt-4 leading-relaxed">Take one question from dispatch. Use the AI Search Field Guide to check the answer, interview a technician and improve one page. Then compare qualified calls and booked jobs over two 28-day periods.</p>
      </div>
      <WorkbookForm />
    </div>
    <h2 className="mt-16 text-3xl font-bold">Read the six field guides</h2>
    <p className="mt-3 max-w-3xl">Read each article without signing up. The workbook brings the exercises together with space for your notes and links to our January 4, 2027 episode of A Chat with Chat featuring Dmitry Dragilev.</p>
    <ol className="mt-7 grid gap-4 md:grid-cols-2">
      {lessons.map(({slug,title,description},i)=><li key={slug}>
        <a href={"/blog/"+slug} className="block h-full rounded-2xl border border-green-800/25 p-6 hover:bg-[#eff5ee]">
          <span className="text-sm font-bold text-green-800">WORKSHEET 0{i+1}</span>
          <h3 className="my-2 text-xl font-bold underline underline-offset-4">{title}</h3>
          <p>{description}</p>
        </a>
      </li>)}
    </ol>
  </div>;
}
