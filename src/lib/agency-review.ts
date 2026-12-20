import { guides } from "@/data/agency-guides";
export const categories = [...guides.filter(g => g.slug !== "bilingual-hvac-answering-services").map(g => g.title), "HVAC marketing", "Plumbing marketing", "Roofing marketing", "Home services AI SEO"];
export const requests = ["New listing", "Correction"];
