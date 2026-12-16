import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="forest-hero" aria-labelledby="hero-heading">
      <Image src="/images/sequoia-painted-landscape-hero.webp" alt="" fill priority sizes="100vw" className="forest-hero-image" />
      <div className="forest-hero-shade" aria-hidden="true" />
      <div className="forest-hero-content">
        <p className="forest-eyebrow">Led by Aaron Husak, former HVAC company owner</p>
        <h1 id="hero-heading">AI Search Marketing for HVAC and Plumbing Companies</h1>
        <Link href="/pricing" className="mt-4 inline-block text-base font-semibold text-[#C8EDD2] underline underline-offset-4">Free Snapshot · $750 Owner Review · Monthly work from $1,799</Link>
        <p className="forest-hero-promise">When a homeowner asks ChatGPT who to call in your city, does your company come up? I’ll show you who gets named, which sources appear and what I’d fix first.</p>
        <ul className="forest-hero-evidence" aria-label="Why work with Aaron">
          <li>13 years running Balanced Comfort</li>
          <li>Grew the team to 133 employees</li>
          <li>Four consecutive Inc. 5000 appearances</li>
          <li>Work directly with Aaron on search visibility</li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-white">Selected for <a href="https://www.contractingbusiness.com/columns/article/21277790/introducing-contracting-business-influencer-team" className="font-semibold underline underline-offset-4">Contracting Business&rsquo;s 2024 Team of Influencers</a>.</p>
        <div className="forest-hero-actions">
          <Link href="/ai-search-assessment" data-analytics-source="home_hero_snapshot" className="forest-button">Get My Free AI Search Snapshot <span aria-hidden="true">&#8599;</span></Link>
          <Link href="#client-case-studies" className="forest-hero-proof-link">See client results <span aria-hidden="true">&#8595;</span></Link>
        </div>
        <p className="forest-hero-trades">HVAC <span aria-hidden="true">&middot;</span> Plumbing <span aria-hidden="true">&middot;</span> Roofing <span aria-hidden="true">&middot;</span> Restoration <span aria-hidden="true">&middot;</span> Electrical <span aria-hidden="true">&middot;</span> Home Services</p>
      </div>
    </section>
  );
}
