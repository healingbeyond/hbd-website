import { guides } from "./guides";
import { knowledge } from "./knowledge";
export const siteUrl = "https://healingbeyonddiagnosis.ca";
export const pages = {
  "/": {
    "title": "Emotional Recovery & Caregiver Support in Ontario | HBDI",
    "description": "Based in Renfrew County, HBDI offers non-clinical emotional recovery resources and caregiver support following brain injury, stroke, chronic illness and disability."
  },
  "/about": {
    "title": "Our Mission & Founder Corey Furnival | HBDI",
    "description": "Learn about Healing Beyond Diagnosis Initiative, founder Corey Furnival, lived experience, Beyond Diagnosis Theory™ and our developing community support approach."
  },
  "/bdrs": {
    "title": "Beyond Diagnosis Recovery System™ | HBDI",
    "description": "Explore BDRS, BDRA, the Five Pillars and caregiver self-reflection tools for life after diagnosis. Educational resources, not clinical or diagnostic assessments."
  },
  "/steph-sara": {
    "title": "Senior Support & Aging Resources | HBDI",
    "description": "Explore STEPH and SARA, person-centred aging resources for changing roles, independence, caregivers and practical support. Tools are non-diagnostic."
  },
  "/resources": {
    "title": "Emotional Recovery & Community Support Resources | HBDI",
    "description": "Find recovery tools, free worksheets, caregiver resources and the Ontario Resource Navigator for life after brain injury, illness or disability."
  },
  "/podcast": {
    "title": "The Recovery Paradox with Corey Furnival | HBDI",
    "description": "Listen to The Recovery Paradox, an HBDI podcast about brain injury, invisible grief, identity, caregiving and emotional recovery, hosted by Corey Furnival."
  },
  "/contact": {
    "title": "Emotional Recovery Support in Renfrew County | HBDI",
    "description": "Contact Healing Beyond Diagnosis Initiative in the Ottawa Valley, Ontario, to learn about non-clinical recovery resources and caregiver support."
  },
  "/guides": { title: "Emotional Recovery and Caregiver Guides | HBDI", description: "Free guides on identity, invisible grief, brain injury, stroke, chronic illness, hospital discharge, caregiving and aging in Ontario." },
  ...Object.fromEntries(knowledge.map(item => ["/" + item[0], { title: item[1] + " | HBDI", description: item[2] }])),
  ...Object.fromEntries(guides.map(guide => ["/" + guide[0], { title: guide[1] + " | HBDI", description: guide[2] }]))
} as Record<string, {title: string; description: string}>;
export type PublicPath = keyof typeof pages;

export function getPage(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return Object.prototype.hasOwnProperty.call(pages, path) ? pages[path as PublicPath] : undefined;
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": siteUrl + "/#organization",
  name: "Healing Beyond Diagnosis Initiative",
  alternateName: "HBDI",
  url: siteUrl + "/",
  logo: siteUrl + "/logo.png",
  description: "Non-clinical emotional recovery and caregiver support resources following brain injury, stroke, chronic illness, disability and life-changing diagnoses.",
  founder: { "@type": "Person", name: "Corey Furnival", url: siteUrl + "/about" },
  areaServed: [{ "@type": "AdministrativeArea", name: "Renfrew County, Ontario" }, { "@type": "AdministrativeArea", name: "Ontario, Canada" }]
};
