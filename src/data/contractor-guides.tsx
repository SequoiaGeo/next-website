import Link from "next/link";

const published = { date: "December 14, 2026", dateISO: "2026-12-14", readTime: "3 min read" };

export const websiteGuide = {
  ...published,
  slug: "contractor-website-inquiries-estimates",
  title: "From Website Visit to Estimate: What Homeowners Need to Know",
  category: "Website",
  excerpt: "Walk through a service request on your phone, fix the handoff to dispatch and give homeowners an estimate they can compare.",
};

export const visibilityGuide = {
  ...published,
  slug: "measure-ai-search-hvac-plumbing",
  title: "How HVAC and Plumbing Owners Can Measure AI Search Visibility",
  category: "AI Search",
  excerpt: "Test whether AI assistants recommend your company to new customers, check the sources they use and follow inquiries through to booked jobs.",
};

export const contractorGuides = {
  [websiteGuide.slug]: {
    ...websiteGuide, description: websiteGuide.excerpt,
    content: <>
      <p>A homeowner has two water heater estimates open on her phone. One includes removal and disposal. The other says only “standard installation.” She wants to know whether the difference in price reflects a difference in work. Can she find the answer without waiting for a callback?</p>
      <p>When I review a contractor website, I follow one job from the first search through the written estimate. I ask the person who answers the phone to walk through it with me. That is often where we discover a promise the office cannot keep.</p>
      <h2>Try the service page with one hand</h2>
      <p>Start on the page a customer reaches from an ad. Use a phone with the cookie banner visible. Can you see the service, coverage area and a working way to reach the office? Open the menu and check whether a chat bubble covers the call button. Ask someone outside your team what they expect to happen after tapping it.</p>
      <p>Give the customer a choice that reflects how you actually work. If dispatch needs to check availability, label the button “Request a visit.” Use “Book an appointment” when the customer can actually reserve a time. Put the next step beside the button.</p>
      <blockquote>“Tell us your ZIP code and what happened. Our dispatcher will call to check availability and confirm the visit fee before scheduling.”</blockquote>
      <p>Adapt that example to your office. Include a response window only if someone owns it. Keep the first form short enough to complete on a phone. Ask for a way to reply, location and the problem. Give customers a clear confirmation once the office receives the request.</p>
      <h2>Check the handoff to the office</h2>
      <p>A web developer can build the form. A marketing agency can match the landing page to the ad. Your dispatcher knows which details determine whether a job can be scheduled. Bring all three into a test before buying traffic.</p>
      <ol>
        <li>Coordinate an internal test with dispatch. Use a labeled test record and exclude it from reporting.</li>
        <li>Check whether the source, service and callback details reach the right person. Identify who covers breaks and after-hours requests.</li>
        <li>Follow the record through contact, booking and estimate. Record why it stops if the customer declines.</li>
      </ol>
      <p>If the form works but nobody receives the alert, assign the routing fix first. If callers consistently ask whether you serve their town, review your <Link href="/blog/seo-local-search-visibility-home-service-businesses">local profile and service pages</Link>.</p>
      <h2>Write estimates homeowners can compare</h2>
      <p>Replace vague descriptions with a scope a homeowner can read alongside another quote. For a water heater replacement, separate these items.</p>
      <ul>
        <li><strong>Equipment.</strong> Identify the model, capacity and selected options.</li>
        <li><strong>Included work.</strong> Spell out delivery, installation, removal, disposal and who handles permits or fees where applicable.</li>
        <li><strong>Price and exceptions.</strong> Show the total, optional upgrades, exclusions and what would require approval for additional work.</li>
        <li><strong>After installation.</strong> Distinguish the equipment warranty from labor coverage. Name the person to contact with questions.</li>
      </ul>
      <h2>Practice the comparison before a customer does</h2>
      <p>For a sales training exercise, give an AI assistant two fictional estimates. Ask it to “List what each bid explicitly includes. Mark missing details as unknown. Write three questions for the installer.” Have a technician check the result against the original wording.</p>
      <p>If the assistant assumes both bids include disposal, point to the line that supports that claim. If there is none, revise the estimate. This exercise tests clarity. It cannot verify a fair price or establish that two installations are equivalent.</p>
      <p>Sequoia GEO can review your <Link href="/websites">website and landing pages</Link> alongside the process your office uses. <Link href="/contact#book">Book a 15-minute owner-to-owner review</Link> and bring one question homeowners ask after receiving an estimate.</p>
    </>,
  },
  [visibilityGuide.slug]: {
    ...visibilityGuide, description: visibilityGuide.excerpt, modifiedDateISO: "2027-01-01", modifiedDate: "January 1, 2027",
    content: <>
      <p>Try asking an AI assistant two questions. First, ask whether your company replaces water heaters. Then, in a fresh conversation, ask who replaces water heaters in your town. The first checks what the assistant knows about you. The second checks whether a homeowner who has never heard of you might discover your business.</p>
      <h2>Start with the jobs you have room to take</h2>
      <p>Choose one market and two services your crews can handle. Ask dispatch for the words customers use. Save the exact questions, the date, the assistant and the location you included. Here are four examples to adapt.</p>
      <ul>
        <li>Who repairs heat pumps in Fresno on weekends?</li>
        <li>Which San Antonio HVAC contractors provide written estimates for replacing a furnace?</li>
        <li>Who can diagnose a recurring drain problem in Ruskin, Florida?</li>
        <li>Which plumbers in Clovis, California include removal in a water heater replacement quote?</li>
      </ul>
      <p>Repeat the same questions each week. Keep questions containing your name in a separate group. If you add a town, change assistants or rewrite a question, make a note and compare the unchanged group separately.</p>
      <h2>Read the answer and open the sources</h2>
      <p>Record whether the answer names you, recommends you for that specific job or links to your website. Those can happen independently. A guide you wrote may be cited for an explanation while the recommendation goes to another contractor.</p>
      <p>Open the cited page. If a directory lists weekend service you no longer offer, correct the listing. If your site gives no indication of the towns your plumbers serve, add accurate coverage information. If the source is a comparison article, check what evidence the writer used before deciding whether to contact them.</p>
      <h2>Build a scorecard the office can check</h2>
      <p>Suppose 12 of 60 observed answers mention your company. That is 20% visibility in this sample. Only four explicitly recommend your company, and three link to your domain. Those groups may overlap. You cannot add them together or infer how many homeowners searched.</p>
      <ol>
        <li><strong>Discovery.</strong> Record mentions, recommendations and citations separately, with the number of answers examined.</li>
        <li><strong>Visits.</strong> In Analytics, check sessions attributed to AI assistants and the pages people entered. A homeowner who reads an answer and calls directly may leave no referral record.</li>
        <li><strong>Inquiries.</strong> Match accepted forms and actual calls to unique prospects. Keep button taps separate. Ask callers how they found you and preserve their answer alongside the tracked source.</li>
        <li><strong>Bookings.</strong> Check the schedule for those prospects. Record estimates, completed jobs and lost opportunities separately. Leave the source unknown if the records do not support a match.</li>
      </ol>
      <h2 id="change-log" className="scroll-mt-32">Did the answer change after you edited the page?</h2>
      <aside className="my-6 rounded-xl bg-[#edf4ed] p-5">
        <h3>What a real comparison looks like</h3>
        <p>Gemini named Car and Air, an automotive detailing shop, in 116 of 392 answers, up from 76 of 392. That’s <strong>53% more mentions</strong> across two 14-day periods in November and December 2026. In December, ChatGPT named the same shop in 13 of 14 answers about luxury detailing and none about ceramic coating.</p>
        <p>Check each service separately before deciding where to spend time. <Link href="/research/car-and-air">Compare the questions, dates and platforms</Link> or <Link href="/research/ai-search-booked-jobs#one-job">see how we verify a booked job</Link>.</p>
      </aside>

<p>Imagine a Clovis shop adds a verified heat pump installation to its repair page. Before publishing, save the answers to “Who installs heat pumps in Clovis, California?” Keep a second question about a service you leave alone, such as furnace repair in Fresno.</p>
      <ol>
        <li><strong>Before the edit.</strong> Record each question, platform, city, date, repetitions, names and cited URLs. Save missing answers separately.</li>
        <li><strong>On release.</strong> Log what changed, who verified it and when the new page went live. Test the estimate request from a phone.</li>
        <li><strong>Two weeks later.</strong> Repeat the same questions under the same conditions. Check the appointment calendar for qualified inquiries and scheduled estimates in each market.</li>
      </ol>
      <p>If the answer links to the new page but still describes only repairs, record a new citation and an unresolved service error. Open the other cited pages. If both questions changed, investigate broader variation before crediting the edit.</p>
      <p><a href="/research/ai-search-change-log.csv">Download the change log and comparison worksheet (CSV)</a></p>
      <h2>What should an AI search agency actually do?</h2>
      <p>Sequoia GEO reviews the questions customers ask, checks the sources behind answers and identifies gaps in service pages, business profiles and third-party listings. This is part of our <Link href="/geo-agency">AI search visibility work</Link>. It complements <Link href="/hvac-seo">HVAC SEO</Link> and <Link href="/plumbing-seo">plumbing SEO</Link>. The work to improve a page or correct a listing should have a named owner and a review date.</p>
      <p>Ask a prospective provider to show you an answer that omits your business. Which source did the assistant use? What exactly would the provider change? How will they report a week when visibility rises but qualified inquiries fall?</p>
      <p>A useful report answers all three questions and tells you what remains uncertain. <Link href="/contact#book">Book a 15-minute owner-to-owner review</Link> with one service and one town you want to grow.</p>
    </>,
  },
};
