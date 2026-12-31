import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="forest-hero" aria-labelledby="hero-heading">
      <Image src="/images/sequoia-painted-landscape-hero.webp" alt="" fill priority sizes="100vw" className="forest-hero-image" />
      <div className="forest-hero-shade" aria-hidden="true" />
      <div className="forest-hero-content">
        <p className="forest-eyebrow">AI search expertise from a former HVAC owner</p>
        <h1 id="hero-heading">AI Search Marketing for HVAC and Plumbing Companies</h1>
        <p className="forest-hero-promise">When homeowners ask ChatGPT who to call, does it recommend you? See who shows up and what to fix first.</p>
        <p className="forest-hero-fit">We typically work with teams running 3 to 30 trucks.</p>
        <div className="forest-hero-actions">
          <Link prefetch={false} href="/ai-search-assessment" data-analytics-source="home_hero_snapshot" className="forest-button">Get My Free AI Search Snapshot <span aria-hidden="true">&#8599;</span></Link>
          <Link prefetch={false} href="#client-case-studies" className="forest-hero-proof-link">See client results <span aria-hidden="true">&#8595;</span></Link>
          <Link prefetch={false} href="/contact#book" data-analytics-source="home_hero_booking" className="forest-hero-proof-link forest-mobile-book">Talk to Aaron <span aria-hidden="true">&#8599;</span></Link>
        </div>
        <ul className="forest-hero-evidence" aria-label="Why work with Aaron">
          <li>13 years running Balanced Comfort</li>
          <li>Grew the team to 133 employees</li>
          <li>Four consecutive Inc. 5000 appearances</li>
        </ul>
        <p className="mt-4 hidden text-base leading-relaxed text-white sm:block">Selected for <a href="https://www.contractingbusiness.com/columns/article/21277790/introducing-contracting-business-influencer-team" className="font-semibold underline underline-offset-4">Contracting Business&rsquo;s 2024 Team of Influencers</a>.</p>
        <p className="forest-hero-trades">HVAC <span aria-hidden="true">&middot;</span> Plumbing <span aria-hidden="true">&middot;</span> Roofing <span aria-hidden="true">&middot;</span> Restoration <span aria-hidden="true">&middot;</span> Electrical <span aria-hidden="true">&middot;</span> Home Services</p>
      </div>
    </section>
  );
}
