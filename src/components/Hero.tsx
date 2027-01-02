import HomeScorecard from "./HomeScorecard";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="forest-hero" aria-labelledby="hero-heading">
      <Image src="/images/sequoia-painted-landscape-hero.webp" alt="" fill priority sizes="100vw" className="forest-hero-image" />
      <div className="forest-hero-shade" aria-hidden="true" />
      <div className="forest-hero-content">
        <h1 id="hero-heading">AI Search for HVAC and Plumbing Companies</h1>
        <p className="forest-hero-promise">Can homeowners find you and book a job? Enter your website to see what to fix first.</p>
        <HomeScorecard />
      </div>
    </section>
  );
}
