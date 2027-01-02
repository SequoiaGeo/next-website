import Image from "next/image";
import Link from "next/link";

export default function OperatorStory() {
  return (
    <section aria-labelledby="operator-story-heading" className="border-y border-[#0D2318]/15 bg-[#f7f5ef] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-9 px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:gap-16 lg:px-8">
        <figure>
          <Image src="/images/aaron-painted-black-hat.webp" alt="Painted headshot of Aaron Husak in his black Sequoia GEO hat" width={1122} height={1402} sizes="(max-width: 767px) 90vw, 400px" className="mx-auto h-auto w-full max-w-[400px] rounded-sm" />
          <figcaption className="mt-3 text-sm leading-relaxed text-gray-600">Aaron Husak, Founder of Sequoia GEO.</figcaption>
        </figure>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#1A5C3A]">The experience behind the work</p>
          <h2 id="operator-story-heading" className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0D2318] sm:text-4xl">I started by picking up the phone.</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-700">I spent 13 years running Balanced Comfort. We grew to 133 employees and made the <a href="https://www.inc.com/profile/balanced-comfort" className="font-semibold underline underline-offset-4">Inc. 5000 four years in a row</a>.</p>
          <p className="mt-4 text-base leading-relaxed text-gray-700">As a former HVAC owner, I want to know what happened after the phone rang. Did the caller need the work we wanted? Could we get a crew there? Did we book the job?</p>
          <p className="mt-4 text-base leading-relaxed text-gray-700">I started Sequoia GEO in October 2025 to help other owners answer those questions about their marketing.</p>
          <p className="mt-4 text-base text-gray-700">Member of <a href="https://www.contractingbusiness.com/columns/article/21277790/introducing-contracting-business-influencer-team" className="font-semibold underline underline-offset-4">Contracting Business&rsquo;s 2024 Team of Influencers</a>.</p>
          <Link href="/about-sequoia-geo" className="mt-6 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Meet Aaron and see his operating background</Link>
        </div>
      </div>
    </section>
  );
}
