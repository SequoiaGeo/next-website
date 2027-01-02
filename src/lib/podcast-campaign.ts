export function podcastCampaign(raw: unknown) {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as Record<string,unknown>;
  const code = (k: string) => {
    const v = p[k];
    return typeof v === "string" && /^[a-z0-9_-]{1,64}$/i.test(v) ? v : "";
  };
  const utm_campaign = code("utm_campaign");
  if (!/^podcast_ep[0-9]{2,4}$/.test(utm_campaign)) return null;
  return {utm_campaign, utm_source:code("utm_source"), utm_medium:code("utm_medium"), utm_content:code("utm_content")};
}
