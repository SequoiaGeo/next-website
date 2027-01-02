import HomeScorecard from "./HomeScorecard";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="forest-hero" aria-labelledby="hero-heading">
      <Image src="/images/sequoia-painted-landscape-hero.webp" alt="Sequoia trees overlooking a mountain valley" aria-hidden="true" fill priority sizes="100vw" className="forest-hero-image" />
      <div className="forest-hero-shade" aria-hidden="true" />
      <div className="forest-hero-content">
        <h1 id="hero-heading">AI Search &amp; Local SEO for Home Service Companies</h1>
        <p className="forest-hero-promise">We help homeowners find you on Google and ChatGPT. We improve your website so more of them call or book a job.</p>
        <HomeScorecard />
      </div>
    </section>
  );
}
