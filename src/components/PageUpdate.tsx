export default function PageUpdate({path}: {path: string}) {
  const url = "https://www.sequoiageo.com" + path;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage",
    url, dateModified: "2026-12-19", publisher: {"@id":"https://www.sequoiageo.com/#organization"}
  })}} />;
}
