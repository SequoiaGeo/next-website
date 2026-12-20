export type Guide = {
  slug: string; reviewed?: string; description?: string; title: string; intro: string; test: string; decision: string;
  rows: [string, string, string, string][];
};
const hook = "https://hookagency.com/general-marketing-lp/";
const infuse = "https://infuseai.agency/home-services";
const method = "/ai-search-methodology";

export const guides: Guide[] = [
  {
    "slug": "ai-search-with-an-existing-web-team",
    "reviewed": "2026-12-17",
    "title": "Already have a website team? Compare three AI search providers before paying twice.",
    "intro": "Your web company bills you for two service pages a month. An AI search proposal includes two more. Before you sign, ask both teams who will update the page a homeowner actually finds.",
    "test": "Try this with one job you want more of. Ask each provider how they would handle an AC replacement page showing an expired financing offer. Who finds the error, who can change it, and who checks the answer again?",
    "decision": "Ask for one example with a page address, the correction, the person responsible for publishing, and a date to recheck. If both providers include the same work, ask for a revised scope. Keep a copy of the original answer so you can tell whether the source changed and whether the AI answer changed too.",
    "rows": [
      [
        "Hook Agency",
        "https://hookagency.com/general-marketing-lp/",
        "If your concern is access. Hook describes client ownership of logins, assets and performance data. Its Local SEO + AEO plan lists monthly reporting on local rankings, Google Business Profile visibility and 25 or more ChatGPT prompts.",
        "Can my current team keep publishing while you provide the monthly findings? Show me how we'd share the change history."
      ],
      [
        "InfuseAI",
        "https://infuseai.agency/home-services",
        "If your site needs technical changes. Its process covers what crawlers can read, business details in the page code and content by service area. That matters when an offer appears correctly on screen but old terms remain elsewhere on the site.",
        "Will you change our templates directly or send requirements to our developer? Who checks other cities using the same template?"
      ],
      [
        "Sequoia GEO",
        "https://www.sequoiageo.com/pricing",
        "If your team can make the fixes. The $750 Owner Review supplies a dated baseline, prioritized fixes and a worksheet for matching inquiries to booked jobs. Foundation costs $1,799 a month for one trade and location with a 90-day initial term. It includes two new or improved pages monthly. Compare that page allowance with your current agreement.",
        "Can we use the written review on our own? Who would repeat the searches once our developer finishes?"
      ]
    ]
  },
  {
    slug: "hvac-ai-search", title: "AI search agencies for HVAC contractors",
    intro: "Your repair schedule is full. You have room for two installations next week. Which agency can tell you who shows up when a homeowner asks for a second opinion on a replacement?",
    test: "Give each agency the same ZIP code. Ask for one urgent repair search and one replacement search. Have them show you which names appear in both, which sources back the answers and where a homeowner can request an estimate.",
    decision: "If the two searches lead to the same generic page, ask how the agency would help a homeowner compare replacement options before booking. A higher repair ranking alone won’t fill the installation schedule.",
    rows: [
      ["Sequoia GEO", "/ai-seo-for-hvac", "Compare emergency repair and installation searches. Our published HVAC checklist checks dispatch hours for one and installation examples for the other.", "Which job types would you prioritize if the installation crew has openings?"],
      ["HVAC SEO", "https://hvacseo.io/research/hvac-ai-visibility-index/", "Its HVAC visibility index examines how recommendations differ across AI systems. Useful when a single screenshot is driving a decision.", "Can you run the comparison again for our service area and equipment mix?"],
      ["Hook Agency", hook, "Publishes a monitoring scope that includes Google Maps and more than 25 ChatGPT prompts.", "How many prompts would cover replacement estimates in our actual towns?"]
    ]
  },
  {
    slug: "plumbing-ai-search", title: "AI search agencies for plumbing companies",
    intro: "A burst pipe and a planned tankless water heater upgrade can both start with a search for a plumber. A homeowner needs very different information before making each call.",
    test: "Give the agency your dispatch hours and the towns where you install water heaters. Ask who is recommended for a leak tonight and who gets mentioned for a tankless estimate next month. Compare the service boundaries in the answers with your dispatch map.",
    decision: "Ask for the first listing or page they would correct, who will edit it and how they’ll check the change. If you pay for after-hours coverage, include the answering service in the test.",
    rows: [
      ["InfuseAI", infuse, "Describes checks across several AI products and links to plumbing-specific material. A fit for comparing the business facts those products can read.", "Which source would you correct first if an answer promises 24-hour service?"],
      ["Sequoia GEO", "/geo-for-plumbers", "Our plumbing guide and Snapshot give owners a starting point for reviewing services and source discrepancies.", "Can you show where the answer sends an installation prospect and how we’ll identify a booked estimate?"],
      ["Hook Agency", hook, "Offers search monitoring alongside a paid advertising program that includes call and form review.", "Which calls are covered by each scope, and how do you separate existing customers from new jobs?"]
    ]
  },
  {
    slug: "roofing-ai-search", title: "AI search agencies for roofing companies",
    intro: "One homeowner wants a leak stopped before the next storm. Another is comparing bids for a complete reroof. Which evidence would make your company a credible choice for each?",
    test: "Give each provider a completed project with permission to use its photos, a roof type and a town. Ask how they would document the work, check any manufacturer credentials and connect the project to an estimate request without publishing a customer address.",
    decision: "Ask to see one finished project page and its sources. If you only replace roofs, check whether the agency will flag recommendations that send you small repair calls.",
    rows: [
      ["Hook Agency", "https://hookagency.com/blog/contractor-ai-search-readiness-checklist/", "Publishes a roofing website checklist. Use it to compare how much work each bidder proposes on the existing site.", "Which three checks would change our reroof estimate page?"],
      ["InfuseAI", "https://infuseai.agency/results/roofing-contractor-central-us", "Publishes a roofing contractor case study. Review the metric and time period before applying it to your market.", "What portion of the reported visibility came from Google versus AI recommendations?"],
      ["Sequoia GEO", "/ai-seo-for-roofers", "Our roofing guide focuses the review on information a homeowner can verify about the contractor.", "Which public sources support our materials, service area and scope of work?"]
    ]
  },
  {
    slug: "chatgpt-visibility", title: "ChatGPT visibility agencies for home services",
    intro: "A competitor’s article can be cited in an answer that recommends your business. A report that counts only links will miss the recommendation.",
    test: "Ask for the same unbranded question on three different dates. For each answer, separate companies named, companies actually recommended and pages cited. Ask to see the original answers, including any where your company was absent.",
    decision: "For a first review, request one example with all three columns. For ongoing work, require a stable question set and a record of any changes to geography or platform.",
    rows: [
      ["Sequoia GEO", method, "We publish separate definitions for mentions, recommendations, citations and qualified inquiries. Start here if your reports combine those measures.", "Can you show a referral where you could verify the visit but could not establish the source of the call?"],
      ["Hook Agency", hook, "Specifies a prompt count alongside local rankings and Google Business Profile monitoring.", "How are the prompts chosen, and can we export past answers?"],
      ["InfuseAI", infuse, "Describes testing across multiple assistants and reviewing crawler access.", "When two assistants disagree, how do you decide whether anything needs fixing?"]
    ]
  },
  {
    slug: "former-contractor-founders", title: "Marketing agencies founded by former contractors",
    intro: "Which founders ran an Inc. 5000 contracting company? An owner who has staffed trucks and managed dispatch may ask different questions about your marketing budget. Find out how much access you’ll actually have to that person.",
    test: "Ask the person who will manage the account what they would do if the phone is ringing but half the calls are from existing customers. Then ask who would review those calls with your office manager.",
    decision: "Ask for the first meeting agenda and the name of the person who will attend. Ownership history is useful context. Evaluate the proposed work and available references separately.",
    rows: [
      ["All Contractor Marketing", "https://www.allcontractor.com/about", "Chris and Michele describe owning and selling an HVAC business before starting their agency.", "Which decisions do the founders still make on a contractor account?"],
      ["Sequoia GEO", "/about-sequoia-geo", "Aaron Husak spent 13 years building and running Balanced Comfort. Sequoia offers direct work with Aaron.", "How would Aaron use our schedule to choose which homeowner questions to test first?"]
    ]
  },
  {
    slug: "lead-to-booked-job", title: "Agencies that track contractor leads to booked jobs",
    intro: "A homeowner fills out your form, calls twice and books one visit. Ask each agency to show you exactly how that sequence would appear in its report.",
    test: "Request a redacted example with the original source, inquiry, booking status and follow-up. Add a missed call, a repeat customer and a cancellation. Ask which records count toward the booking rate and why.",
    decision: "Choose a provider that can explain what stays unknown. A call to your main line without a referral record or a customer’s explanation should stay unattributed.",
    rows: [
      ["Hook Agency", hook, "Its paid advertising offer describes listening to calls, reading forms and reporting booked jobs.", "Does that review include organic calls and calls transferred through an answering service?"],
      ["Scorpion", "https://www.scorpion.co/home-services/marketing-solutions/leads-ai/", "Leads AI covers lead scoring and identifying which leads generate bookings.", "Can my team correct a classification and see the change in the next report?"],
      ["Sequoia GEO", method, "Our measurement guide defines the stages from an AI mention through a booked job. Matching inquiries to appointments depends on access to your records.", "Which parts of the match can you verify with the systems we already use?"]
    ]
  },
  {
    "slug": "bilingual-hvac-answering-services",
    "reviewed": "2026-12-20",
    "title": "Which HVAC answering services can book a call in Spanish?",
    "intro": "Southern Voices explicitly describes booking HVAC calls in Spanish. ACC Solutions and Answering365 each describe both Spanish support and scheduling. I’d ask all three to show me a confirmed appointment in the dispatch calendar before routing a single customer to them.",
    "description": "Compare three bilingual HVAC answering services on scheduling, urgent calls and proof of booking. Includes a Spanish test call and an owner scorecard.",
    "test": "A homeowner asks in Spanish who can replace an aging air conditioner. Your company gets mentioned. The homeowner calls at 7 p.m. Your answering service marks the call “handled.” What does the dispatcher see the next morning?",
    "decision": "That depends on whether an agent scheduled the estimate, sent a message or promised a callback. The difference matters when you decide how much to spend finding the next homeowner.",
    "rows": [
      [
        "Southern Voices",
        "https://southernvoices.com/industries/hvac/",
        "Describes 24/7 English and Spanish HVAC booking, escalation using shop rules and direct scheduler access or a custom software connection.",
        "Give the agent a replacement estimate and a routine tune-up. Can they assign the right appointment length and crew for each?"
      ],
      [
        "ACC Solutions",
        "https://accsolutions.com/industries/home-services/hvac/",
        "Lists English and Spanish service, direct booking for service and estimates, and escalation of urgent HVAC calls to the on-call technician.",
        "Ask a Spanish-speaking agent to book a Saturday estimate in a ZIP code where you only run weekday estimates. Verify the alternative they offer."
      ],
      [
        "Answering365",
        "https://answering365.com/hvac-answering-services/",
        "Describes bilingual agents, 24-hour answering, scheduling in your calendar or field software, and dispatch according to your rules.",
        "Use a scenario that meets your shop’s urgent-call policy. Have the first on-call contact miss the test alert. Who follows up and where is it logged?"
      ]
    ]
  }
];
