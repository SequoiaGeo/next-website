import type { Metadata } from "next";
import PolicyContact from "@/components/PolicyContact";
import PageUpdate from "@/components/PageUpdate";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-20" },
  alternates: { canonical: "https://www.sequoiageo.com/terms-conditions" },
  title: "Terms & Conditions | Sequoia GEO",
  description:
    "Review the terms and conditions governing the use of Sequoia GEO's marketing services, website, and related offerings.",
};

export default function TermsConditions() {
  return (
    <section className="py-20 px-4">
      <PageUpdate path="/terms-conditions" modified="2026-12-20" />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0D2318] mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-gray-500 mb-12">
          Last updated December 20, 2026
        </p>

        <div className="prose prose-lg max-w-none space-y-10 text-gray-700">
          <p>
            These Terms and Conditions (&quot;Terms&quot;) govern your use of
            the Sequoia GEO website and the marketing services provided by
            Sequoia GEO LLC (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;). By accessing our website or engaging our services,
            you agree to be bound by these Terms.
          </p>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Services
            </h2>
            <p>
              Sequoia GEO provides digital marketing services including, but not
              limited to, Generative Engine Optimization (GEO), search engine
              optimization (SEO), pay-per-click advertising (PPC), website
              design, content creation, and marketing strategy consulting. The
              specific scope, deliverables, and timelines for each engagement
              will be outlined in a separate service agreement or statement of
              work between the Company and the client.
            </p>
            <p className="mt-3">
              We reserve the right to modify, suspend, or discontinue any aspect
              of our services at any time with reasonable notice to active
              clients.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Payment Terms
            </h2>
            <p>
              Payment terms, including fees, billing frequency, and due dates,
              will be specified in the applicable service agreement. Unless
              otherwise stated:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>
                Invoices are due upon receipt or within the timeframe specified
                in your service agreement.
              </li>
              <li>
                Late payments may incur a fee of 1.5% per month on the
                outstanding balance, or the maximum amount permitted by law,
                whichever is less.
              </li>
              <li>
                We reserve the right to suspend services for accounts that are
                more than 30 days past due.
              </li>
              <li>
                All fees are non-refundable unless otherwise stated in these
                Terms or your service agreement.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Client Responsibilities
            </h2>
            <p>
              Clients agree to provide timely access to necessary accounts,
              assets, content, and approvals required for the performance of our
              services. Delays caused by the client&apos;s failure to provide
              required materials may affect project timelines and deliverables.
            </p>
          </div>

          <div id="account-ownership" className="scroll-mt-28">
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Account ownership and access
            </h2>
            <p>
              You retain ownership and control of your domain, website, Google
              Business Profile, Google Ads and Local Services Ads accounts,
              Search Console, analytics, call-tracking account and the data you
              provide. Where the platform allows, you grant Sequoia GEO manager
              or delegated access for the agreed work.
            </p>
            <p className="mt-3">
              When the engagement ends, our access ends. You keep your accounts,
              data and website, including the pages already published on it.
              The payment conditions below apply to ownership of deliverables
              we create. They do not affect your ownership of or access to
              your accounts.
            </p>
          </div>

          <div id="intellectual-property" className="scroll-mt-28">
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Intellectual Property
            </h2>
            <p>
              All original content, designs, strategies, and materials created
              by Sequoia GEO during an engagement remain the intellectual
              property of Sequoia GEO until the applicable invoice is paid in
              full. Upon full payment, ownership of client-specific deliverables
              transfers to the client, unless otherwise specified in the service
              agreement.
            </p>
            <p className="mt-3">
              Sequoia GEO retains the right to use anonymized or aggregated data
              from client engagements for portfolio, case study, and marketing
              purposes, unless the client provides written objection.
            </p>
            <p className="mt-3">
              The Sequoia GEO name, logo, and brand assets are and remain the
              exclusive property of Sequoia GEO and may not be used without
              prior written consent.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              No Guarantee of Results
            </h2>
            <p>
              While we employ industry best practices and data-driven strategies,
              digital marketing results are influenced by many factors outside
              our control, including search engine algorithm changes, market
              conditions, competitor activity, and platform policies. Sequoia GEO
              does not guarantee specific rankings, traffic levels, lead volumes,
              or revenue outcomes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, Sequoia GEO shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages arising out of or related to the use of our
              services or website, regardless of the theory of liability.
            </p>
            <p className="mt-3">
              Our total cumulative liability for any claims arising from or
              related to our services shall not exceed the total fees paid by
              the client to Sequoia GEO during the six (6) months preceding the
              event giving rise to the claim.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Indemnification
            </h2>
            <p>
              You agree to indemnify, defend, and hold harmless Sequoia GEO and
              its officers, employees, and agents from any claims, liabilities,
              damages, losses, or expenses arising from your breach of these
              Terms, your use of our services, or any content or materials you
              provide to us.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Termination
            </h2>
            <p>
              Either party may terminate a service engagement as specified in the
              applicable service agreement. Upon termination, the client is
              responsible for payment of all fees for services rendered through
              the date of termination. Sections relating to intellectual
              property, limitation of liability, indemnification, and governing
              law shall survive termination.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of the State of California, without regard to its
              conflict of law principles. Any disputes arising from these Terms
              or our services shall be resolved exclusively in the state or
              federal courts located in Fresno County, California.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Changes to These Terms
            </h2>
            <p>
              We reserve the right to update these Terms at any time. Changes
              will be posted on this page with an updated effective date.
              Continued use of our website or services after changes are posted
              constitutes your acceptance of the revised Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Contact Information
            </h2>
            <p>
              Contact us with questions about these Terms.
            </p>
            <PolicyContact />
          </div>
        </div>
      </div>
    </section>
  );
}
