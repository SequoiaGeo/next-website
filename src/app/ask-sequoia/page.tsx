import type { Metadata } from "next";
import AskSequoiaExperience from "@/components/AskSequoiaExperience";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.sequoiageo.com/ask-sequoia" },
  title: "Ask Sequoia | Approved Public Facts",
  description:
    "Ask about Sequoia GEO services, published starting prices, fit, the free AI Search Snapshot, methodology, public case-study evidence, and contact options.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function AskSequoiaPage() {
  return <AskSequoiaExperience />;
}
