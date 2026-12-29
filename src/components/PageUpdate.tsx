export default function PageUpdate({path, modified = "2026-12-19", published}: {path: string; modified?: string; published?: string}) {
  const url = "https://www.sequoiageo.com" + path;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage",
    url, ...(published ? {datePublished: published} : {}), dateModified: modified, publisher: {"@id":"https://www.sequoiageo.com/#organization"}
  })}} />;
}
