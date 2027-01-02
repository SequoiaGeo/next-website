import type { Metadata } from "next";
import PolicyContact from "@/components/PolicyContact";
import PageUpdate from "@/components/PageUpdate";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-20" },
  alternates: { canonical: "https://www.sequoiageo.com/privacy-policy" },
  title: "Privacy Policy | Sequoia GEO",
  description:
    "Sequoia GEO's privacy policy outlines how we collect, use, and protect your personal information when you use our marketing services and website.",
};

export default function PrivacyPolicy() {
  return (
    <section className="py-20 px-4">
      <PageUpdate path="/privacy-policy" modified="2027-01-02" />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0D2318] mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-12">
          Updated January 2, 2027.
        </p>

        <div className="prose prose-lg max-w-none space-y-10 text-gray-700">
          <div id="assessment-email-consent">
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">Assessment Requests and Optional Marketing Emails</h2>
            <p>When you request a website assessment, we use your submitted website, name, and email address to review your website and respond. The separate marketing-email checkbox is optional and unchecked by default. You can receive your assessment without subscribing to marketing emails. We record your submitted choice, the notice wording and version, and the time it was recorded with your assessment request in our notification and customer-management systems. If you opt in, we may send occasional Sequoia GEO marketing emails. You can unsubscribe using the link in a marketing email or contact us to withdraw your permission. Leaving the checkbox unchecked does not cancel a previous subscription; use the unsubscribe option to do that. This checkbox does not authorize marketing texts or calls.</p>
          </div>
          <div id="contact-card">
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">Digital Contact Card</h2>
            <p>When you request Aaron’s contact details, we use the email address you enter to send that one requested email through our email delivery provider, Resend. This request does not subscribe you to marketing emails or create a sales inquiry in our CRM. Delivery records may be retained by our email provider to operate and protect the service. We use temporary hashed email and network identifiers to limit repeated requests and abuse. Please enter only your own email address.</p>
          </div>
          <p>
            Sequoia GEO (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) is committed to protecting the privacy of our
            clients and website visitors. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you visit
            our website or engage our marketing services.
          </p>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Information We Collect
            </h2>
            <p className="mb-3">
              We may collect personal information that you voluntarily provide
              when you:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fill out a contact form or request a consultation</li>
              <li>Submit a question through the Ask Sequoia knowledge search</li>
              <li>Subscribe to our newsletter or marketing communications</li>
              <li>Engage us for marketing services</li>
              <li>Communicate with us via email, phone, or live chat</li>
            </ul>
            <p className="mt-3">
              This information may include your name, email address, phone
              number, business name, website URL, and any other details you
              choose to provide.
            </p>
            <p className="mt-3">
              When you submit a question through Ask Sequoia, we may retain and
              review the submitted question, whether it was typed or selected
              from a suggestion, the page where it was submitted, the answer or
              refusal category, and the public sources returned. Questions may
              be reviewed to improve Ask Sequoia and this website. Please do not
              enter contact, account, private, or confidential information in
              the knowledge search.
            </p>
            <p className="mt-3">
              We also automatically collect certain information when you visit
              our website, including your IP address, browser type, operating
              system, referring URLs, pages viewed, and the dates and times of
              your visits. This data is collected through cookies, web beacons,
              and similar tracking technologies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Use of Information
            </h2>
            <p className="mb-3">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide, operate, and improve our marketing services</li>
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>
                Send you marketing communications, service updates, and
                promotional materials (you may opt out at any time)
              </li>
              <li>
                Analyze website usage and trends to enhance the user experience
              </li>
              <li>
                Review submitted knowledge-search questions to identify visitor
                needs and improve our website content and Ask Sequoia experience
              </li>
              <li>
                Generate aggregated, anonymized analytics to improve our
                offerings
              </li>
              <li>
                Comply with applicable laws, regulations, and legal processes
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Submitted Knowledge Searches
            </h2>
            <p>
              Submitted Ask Sequoia questions are recorded separately from our
              general website analytics. We do not send the question text to
              Google Analytics or use it as advertising audience data. We use
              these records for the legitimate business purpose of understanding
              what visitors want to know and improving our website and knowledge
              experience. We retain submitted questions only for as long as they
              are reasonably needed for those purposes, after which they may be
              deleted or retained only in aggregated or de-identified form.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Data Security
            </h2>
            <p>
              We implement commercially reasonable administrative, technical, and
              physical safeguards to protect your personal information from
              unauthorized access, use, alteration, and disclosure. However, no
              method of transmission over the Internet or electronic storage is
              completely secure. While we strive to protect your information, we
              cannot guarantee its absolute security.
            </p>
          </div>

          <section id="scorecard-data" className="scroll-mt-28">
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">Sequoia Scorecard</h2>
            <p>We use Vercel BotID to check for automated traffic. To limit repeated requests we use temporary counters keyed by a hashed network address or website. These counters expire within 25 hours and are separate from marketing analytics.</p>
            <p>For up to 90 days our private reporting system keeps a scan reference, time, result, submitted domain and public findings such as business name, service area and contact options. We use them to improve the tool and identify potential business opportunities. A scan alone does not sign you up for outreach. Decline cookies before scanning or use Global Privacy Control to omit the domain and findings from these records.</p>
            <p>With analytics consent we can recognize repeat scans in one browser for up to 30 days, record a general traffic source and link booking clicks in the same tab for 30 minutes. Browser counts are estimates. If you ask for a review or choose to link your scan to a booking, we use your email to follow up and match the request with appointments and client records. These separate business records may outlast the scan history. We do not store pasted AI answers in these logs.</p>
          </section>
          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p>
              Optional analytics and advertising measurement stay off until you
              accept our cookie banner. Choose Cookie settings at the bottom left
              of a page to change your decision. Your preference is stored for up
              to 180 days. Forms, navigation and contact links remain available
              when you decline. Our <a href="/cookies" className="underline">Cookie Policy</a> identifies
              the providers, browser storage and external-service limitations.
              You can also manage stored cookies through your browser.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Third-Party Services
            </h2>
            <p>
              We may share your information with trusted third-party service
              providers who assist us in operating our website, conducting our
              business, or providing services to you. These providers are
              contractually obligated to keep your information confidential and
              use it only for the purposes we specify. Third-party services we
              may use include:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>
                Website analytics providers (e.g., Google Analytics)
              </li>
              <li>
                Advertising platforms (e.g., Google Ads, Meta Ads)
              </li>
              <li>Customer relationship management (CRM) tools</li>
              <li>Email marketing platforms</li>
              <li>Transactional email and website hosting providers</li>
              <li>Payment processors</li>
            </ul>
            <p className="mt-3">
              We do not sell, trade, or otherwise transfer your personal
              information to outside parties for their own marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Your Rights
            </h2>
            <p>
              Depending on your jurisdiction, you may have the right to access,
              correct, delete, or restrict the processing of your personal
              information. California residents may have additional rights under
              the California Consumer Privacy Act (CCPA). To exercise any of
              these rights, please contact us using the information below.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Children&apos;s Privacy
            </h2>
            <p>
              Our services are not directed to individuals under the age of 18.
              We do not knowingly collect personal information from children. If
              we become aware that we have collected information from a child,
              we will take steps to delete it promptly.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated effective date. We
              encourage you to review this page periodically.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0D2318] mb-4">
              Contact Information
            </h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our
              data practices, please contact us:
            </p>
            <PolicyContact />
          </div>
        </div>
      </div>
    </section>
  );
}
