import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export const metadata: Metadata = {
  title: "LSA Management for HVAC & Home Service Contractors | Sequoia GEO",
  description:
    "Local Services Ads management for contractors. We review charged leads and credits, check service coverage and trace calls to booked jobs.",
  alternates: { types: { "text/markdown": "https://www.sequoiageo.com/content/pages/lsa-management.md" },
    canonical: "https://www.sequoiageo.com/lsa-management",
  },
};

export default function LsaManagementPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Services", url: "https://www.sequoiageo.com/services" },
          { name: "LSA Management", url: "https://www.sequoiageo.com/lsa-management" },
        ]}
      />
      <ServiceJsonLd
        serviceType={"Google Local Services Ads Management"}
        description={"Google Local Services Ads management for contractors, including profile setup, lead and credit reviews, and budget management."}
        url={"https://www.sequoiageo.com/lsa-management"}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What are Google Local Services Ads?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Local Services Ads let customers contact eligible local providers directly from Google. You pay for valid leads. Your office still needs to confirm what the caller needs and whether a visit was booked."
                }
              },
              {
                "@type": "Question",
                "name": "How are Local Services Ads different from Google Ads?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Search campaigns generally charge for clicks. Local Services Ads charge for qualifying contacts. Compare both channels using distinct customers who scheduled work."
                }
              },
              {
                "@type": "Question",
                "name": "How much do Local Services Ads cost?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Prices vary by job type and market. Divide spend after posted credits by verified new bookings for the same group of leads. If no jobs booked, show the spend and zero bookings separately."
                }
              },
              {
                "@type": "Question",
                "name": "What makes LSA leads lower quality than other channels?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A genuine inquiry can still be a poor fit for your crew. Google does not issue credits just because you do not cover a requested service or area. Check your job types and service areas when a mismatch repeats."
                }
              },
              {
                "@type": "Question",
                "name": "How does Google rank Local Services Ads?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Google considers the bid, relevance and profile quality, including responsiveness and reviews. Keep coverage accurate and make sure the office can answer during advertised hours."
                }
              },
              {
                "@type": "Question",
                "name": "Should I run Local Services Ads and Google Ads at the same time?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It depends on demand and capacity. Separate the campaigns in your call records, check for repeat contacts and compare cost per booked job before increasing either budget."
                }
              }
            ]
          })
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              Google Local Services Ads
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              Local Services Ads Management{" "}
              <span className="text-[#1A5C3A]">for Booked Jobs</span>
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              We check what Google charged, which calls reached your office and which customers booked. When the wrong jobs keep coming in, we review your service areas and job types.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1A5C3A]/25 transition hover:bg-[#0D2318]"
              >
                Get an LSA Audit
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a href="tel:5595213122" className="text-base font-medium text-[#1A5C3A] hover:text-[#0D2318] transition-colors">
                (559) 521-3122
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              What Most LSA Management Gets Wrong
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Agencies set up your profile and collect a monthly fee. Here&rsquo;s what actually drives your cost per booked job.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "Calls outside your scope",
                body: "A caller needs a job you do not handle. Check the categories and towns that brought in the call before paying for more of the same.",
              },
              {
                title: "Budget set-and-forget",
                body: "LSA bids need to move with your season. An HVAC company in July and January have completely different optimal weekly budgets. Static budgets waste money at peak and starve you when it matters.",
              },
              {
                title: "Outdated service areas",
                body: "Google's radius defaults are often wrong. If your LSA profile covers towns your trucks can't reach profitably, you're paying for leads you'll never close.",
              },
              {
                title: "No connection to jobs booked",
                body: "LSA reports cost per lead. That number is meaningless without knowing how many of those leads your CSR team actually converted into scheduled jobs.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-bold text-[#3A9E6A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8EDD2]/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              What Our LSA Management Includes
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Everything that actually moves your cost per booked job.
            </p>
          </div>

          <div className="mx-auto max-w-4xl grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🧾",
                title: "Lead and credit review",
                body: "We compare charged leads and posted credits with call outcomes. Core covers weekly review of up to 40 charged leads per month for one account.",
              },
              {
                icon: "📍",
                title: "Service Area Optimization",
                body: "We map your profitable service radius based on your actual job data and adjust your LSA coverage to match, keeping you out of the zones that drain margin.",
              },
              {
                icon: "💰",
                title: "Weekly Budget Management",
                body: "We adjust your weekly spend cap based on your season, your current booking rate, and capacity. You won't overspend in slow months or get throttled in peak season.",
              },
              {
                icon: "⭐",
                title: "Review Velocity Strategy",
                body: "We help your office ask customers for honest reviews after service and keep the process consistent across crews.",
              },
              {
                icon: "📊",
                title: "Cost Per Booked Job Tracking",
                body: "We connect your LSA performance to your CRM or ServiceTitan data so you see cost per booked job, not just cost per lead. That's the number that matters.",
              },
              {
                icon: "🔔",
                title: "Profile Health Monitoring",
                body: "LSA profiles get flagged, limited, or suspended without warning. We monitor your profile status and respond to any Google verification requests within 24 hours.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-100 bg-[#fafaf8] p-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-base font-bold text-[#1a1a1a] mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study proof strip */}
      <section className="bg-white pt-16 pb-4">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              How we check a campaign
            </p>
            <p className="text-lg font-bold text-[#1a1a1a]">
              Follow a charged lead to the office
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Take a call from last week. Did someone answer, did the customer need a service you offer, and did dispatch record an appointment? Check the charge and any later credit separately.
            </p>
            <Link
              href="/case-studies/luma-exteriors"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
            >
              Read the case study
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Operator credibility */}
      <section className="bg-[#f0f7f3] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl mb-6">
              I Ran an HVAC Company for 13 Years. I Know What a Real Lead Is Worth.
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Before Sequoia GEO, I ran Balanced Comfort Heating &amp; Air for over a decade and grew it to 133
                employees and four consecutive Inc. 5000 appearances. I managed Google LSAs as a
                business owner, not as an agency account manager. Building relationships with the right lead channels while tracking each one to jobs booked is what that experience taught me.
              </p>
              <p>
                That means I know that a no-heat call in January booked same day is worth five times
                a tune-up lead in March. I know your CSR can convert an LSA call at 65% if the
                script is right, and 35% if it isn&rsquo;t. And I know that a $60 lead that books a
                $4,000 system replacement is a better LSA than a $25 lead that no-shows.
              </p>
              <p>
                That context changes every decision we make in your account.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1A5C3A]/25 transition hover:bg-[#0D2318]"
              >
                Talk to Aaron
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/lsa-guide"
                className="inline-flex items-center justify-center rounded-lg border-2 border-[#1A5C3A] px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#1A5C3A] hover:text-white"
              >
                Read the LSA Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              Who This Is For
            </h2>
          </div>
          <div className="mx-auto max-w-3xl grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              "HVAC contractors spending $3k+/mo on LSAs with no clear cost-per-job visibility",
              "Home service companies that want to check lead quality against booked work",
              "Contractors who got their LSA profile limited or suspended",
              "Plumbing and electrical companies entering LSA for the first time",
              "Multi-location operators needing separate LSA profiles managed consistently",
              "Companies whose current agency isn't tracking leads to jobs booked",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#fafaf8] p-4">
                <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#3A9E6A] flex items-center justify-center">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <p className="text-sm text-gray-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              How Our LSA Management Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              A clear process for turning your Local Services Ads into a predictable lead channel.
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-6">
            {[
              {
                step: "01",
                title: "LSA Profile Audit",
                body: "We review your Google Local Services Ads account from the ground up, phone number verification, service categories, service area boundaries, budget pacing, and lead history. Most contractors have at least one profile issue that is suppressing lead volume or inflating cost per lead.",
              },
              {
                step: "02",
                title: "Charge and coverage check",
                body: "We compare lead charges with any credits Google has posted. Repeated requests outside your territory or trade prompt a review of profile settings and dispatch coverage.",
              },
              {
                step: "03",
                title: "Budget and Bid Optimization",
                body: "Local Services Ads use a weekly budget model. We adjust your spend cap based on your current booking rate, seasonal demand patterns, and your capacity to handle additional jobs. More budget does not always mean more booked jobs, it means more leads you may not be able to convert.",
              },
              {
                step: "04",
                title: "Ongoing Monitoring and Reporting",
                body: "We monitor your Local Services Ads profile weekly, respond to any Google verification requests within 24 hours, and track cost per booked job, not cost per lead. Monthly reporting connects your LSA spend to actual dispatched jobs so you know exactly what your Google Ads investment is producing.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
                <div className="shrink-0 text-3xl font-black text-[#1A5C3A]/20">{item.step}</div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Search Context */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              How Local Services Ads Fit Into Your Digital Marketing Strategy
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Local Services Ads are not a replacement for organic search, Google Business Profile, or your website. They are the top-of-funnel layer that captures the highest-intent local search queries before homeowners scroll to organic results.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "LSAs vs. Organic Search",
                body: "Organic search can help a homeowner compare services before calling. Local Services Ads offer a direct way to reach a provider. We check the full path from discovery to a scheduled appointment.",
              },
              {
                title: "LSAs and Online Reputation",
                body: "Your online reputation directly influences your LSA ranking and conversion rate. Google weights review count and recency in its LSA ranking algorithm, and homeowners comparing providers in the LSA unit look at star ratings before deciding who to call. A company with 200 reviews and a 4.8 rating gets more high quality leads from the same LSA position than a competitor with 40 reviews. Reputation management and LSA management are inseparable, brand visibility in local search is built through both.",
              },
              {
                title: "LSAs on Mobile Devices",
                body: "On mobile, a homeowner can call from the ad without visiting your website. Test the phone route during advertised hours and verify that missed calls get a callback.",
              },
              {
                title: "Tracking LSAs as Part of Your Full Marketing ROI",
                body: "Most digital marketing reporting treats LSA leads in a separate bucket from organic search, direct calls, and paid Google Ads. A properly managed program connects all channels: website visitors from organic search, LSA calls, and paid ad calls should all trace back to dispatched jobs and revenue. Only then can you measure marketing ROI across channels and allocate budget toward the mix that generates the most qualified leads at the lowest cost per booked job, the number that actually drives business growth.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LSA Management Overview */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-white mb-10">
            How LSA Management Works for Home Service Companies
          </h2>
          <div className="space-y-5 text-[#C8EDD2]/80 text-base leading-relaxed max-w-3xl">
            <h3 className="text-lg font-bold text-white mt-2">LSA Is an Active Program, Not a Campaign</h3>
            <p>
              Effective LSA management requires ongoing attention across multiple areas simultaneously. An LSA
              program is not a set-it-and-forget advertising campaign. LSA management is an active process
              that requires budget checks, regular reviews of lead quality,
              and ongoing profile optimization to maintain strong performance for your home service business.
            </p>
            <h3 className="text-lg font-bold text-white mt-2">How LSA Rankings Work</h3>
            <p>
              Home service companies running Google ads compete for a limited number of positions in the LSA
              unit. The ads visible to customers searching Google depend on your review velocity, response
              speed, profile alignment, and account standing. An LSA management company that understands
              these ranking factors helps local service businesses book more jobs from high-intent
              customers searching for HVAC, plumbing, electrical, and roofing services in their market.
            </p>
            <h3 className="text-lg font-bold text-white mt-2">Which leads can receive a credit?</h3>
            <p>
              Google reassesses charged leads and may issue credits automatically. A request for a service or area you do not cover does not qualify on that basis. We check charges and credits each week, then adjust coverage settings where needed. See <a className="font-semibold underline underline-offset-4" href="https://support.google.com/localservices/answer/15100654?hl=en">Google’s automated lead credit policy</a>.
            </p>
            <h3 className="text-lg font-bold text-white mt-2">Connecting LSA Spend to Booked Revenue</h3>
            <p>
              The most valuable thing an LSA management partner provides is the connection between your
              LSA account activity and your actual revenue. Most home service businesses see
              their LSA spend in one bucket and their booked jobs in another. A properly managed LSA program
              connects these two data sources so that you know exactly how much revenue your Google ads
              investment is generating and whether increasing your budget would produce more booked jobs or
              just more junk contacts.
            </p>
          </div>
        </div>
      </section>

      {/* LSA by Trade */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6">
            Google Local Services Ads Management by Trade
          </h2>
          <p className="text-base text-gray-600 leading-relaxed mb-8 max-w-3xl">
            LSA performance differs significantly by trade and market. HVAC, plumbing, electrical, and
            roofing companies all face different lead costs, booking rates and seasonal patterns. Effective
            LSA management accounts for these differences when setting ad budgets, adjusting coverage zones,
            and evaluating lead quality for each home service business. An LSA management partner with
            experience across multiple trades brings this context to every Google ads decision and helps home service companies book more jobs without increasing ad spend.
          </p>
          <div className="space-y-5 text-base text-gray-600 leading-relaxed">
            <h3 className="text-xl font-bold text-[#1a1a1a] mt-4">LSA Management for HVAC Companies</h3>
            <p>
              HVAC companies running Google Local Services Ads have the most pronounced seasonal swings of
              any home service trade. LSA management for HVAC businesses means cutting ad budget in shoulder
              seasons when customer demand falls and maximizing spend during peak cooling and heating months.
              Google&rsquo;s LSA algorithm rewards consistent response time, so an HVAC company that answers
              every Google ad call quickly during peak season builds account history that maintains strong
              positioning during slower periods. LSA management that ignores seasonality costs HVAC companies
              significant ad spend on low-converting customers.
            </p>
            <h3 className="text-xl font-bold text-[#1a1a1a] mt-4">LSA Management for Plumbing Contractors</h3>
            <p>
              Plumbing contractors often see LSA leads that are genuinely urgent. Google ads for plumbing
              businesses attract high-intent customers who are ready to book immediately. This makes plumbing
              LSA programs well-suited to companies with strong customer service teams who can convert
              inbound calls into booked jobs quickly. A plumbing business that responds to Google ad leads
              within a few minutes converts a much higher percentage of those calls than one that follows
              up hours later. LSA management for plumbing companies focuses on response speed, Google review
              velocity, and checks for out-of-territory contacts.
            </p>
            <h3 className="text-xl font-bold text-[#1a1a1a] mt-4">LSA Management for Electrical and Roofing</h3>
            <p>
              Electrical and roofing contractors face different LSA challenges. Roofing LSA management often
              requires seasonal ad budget adjustments after storm events, while electrical LSA management
              needs to carefully define coverage zones to match where licensed electricians can legally
              operate. Both trades benefit from strong Google review programs. Customers comparing companies
              in the Google ads unit click on businesses with more reviews and better ratings. Review
              management and LSA management are inseparable parts of a complete Google advertising strategy
              for home service companies.
            </p>
            <h3 className="text-xl font-bold text-[#1a1a1a] mt-4">Core LSA Management Disciplines Across All Trades</h3>
            <p>
              Across trades we look for the same fundamentals, including accurate lead records,
              prompt customer response, a well-defined coverage zone and a consistent approach to
              generating Google reviews. An LSA management company with expertise across multiple home
              service trades applies this foundation to your specific business and market. The Google Local
              Services Ads platform rewards active management. Businesses that treat their Google ads as a
              passive channel consistently pay more per booked job than companies working with a focused LSA
              management partner.
            </p>
          </div>
        </div>
      </section>

      {/* LSA FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              LSA Management Questions
            </h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-5">
            {[
              {
                q: "What are Google Local Services Ads?",
                a: "Local Services Ads let customers contact eligible local providers directly from Google. You pay for valid leads. Your office still needs to confirm what the caller needs and whether a visit was booked.",
              },
              {
                q: "How are Local Services Ads different from Google Ads?",
                a: "Search campaigns generally charge for clicks. Local Services Ads charge for qualifying contacts. Compare both channels using distinct customers who scheduled work.",
              },
              {
                q: "How much do Local Services Ads cost?",
                a: "Prices vary by job type and market. Divide spend after posted credits by verified new bookings for the same group of leads. If no jobs booked, show the spend and zero bookings separately.",
              },
              {
                q: "What makes LSA leads lower quality than other channels?",
                a: "A genuine inquiry can still be a poor fit for your crew. Google does not issue credits just because you do not cover a requested service or area. Check your job types and service areas when a mismatch repeats.",
              },
              {
                q: "How does Google rank Local Services Ads?",
                a: "Google considers the bid, relevance and profile quality, including responsiveness and reviews. Keep coverage accurate and make sure the office can answer during advertised hours.",
              },
              {
                q: "Should I run Local Services Ads and Google Ads at the same time?",
                a: "It depends on demand and capacity. Separate the campaigns in your call records, check for repeat contacts and compare cost per booked job before increasing either budget.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-2xl border border-gray-100 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
              More Home Services Marketing
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Local Services Ads work best alongside a full digital marketing strategy.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Plumbing SEO", href: "/plumbing-seo" },
              { label: "HVAC SEO", href: "/hvac-seo" },
              { label: "Roofing SEO", href: "/roofing-seo" },
              { label: "Fractional CMO", href: "/fractional-cmo" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#fafaf8] px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition"
              >
                {link.label}
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Get an LSA Audit, No Charge
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              We’ll check your profile, review recent charges and show which records you need to calculate cost per booked job.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#3A9E6A] px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-[#2d7d53]"
              >
                Request the Audit
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="tel:5595213122"
                className="text-base font-medium text-[#3A9E6A] hover:text-white transition-colors"
              >
                (559) 521-3122
              </a>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
