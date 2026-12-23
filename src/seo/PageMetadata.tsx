import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPage, organization, siteUrl } from "./pages";

export function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = getPage(path);
    document.title = page?.title ?? "Healing Beyond Diagnosis Initiative";
    function setMeta(attribute: "name" | "property", key: string, value: string) {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = value;
    }
    const description = page?.description ?? "Educational and reflective resources from Healing Beyond Diagnosis Initiative.";
    setMeta("name", "description", description);
    setMeta("name", "robots", page ? "index, follow" : "noindex, follow");
    setMeta("property", "og:title", document.title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", document.title);
    setMeta("name", "twitter:description", description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (page) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = siteUrl + path;
      setMeta("property", "og:url", siteUrl + path);
    } else {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
    document.getElementById("hbdi-organization-schema")?.remove();
    if (path === "/" || path === "/about") {
      const schema = document.createElement("script");
      schema.id = "hbdi-organization-schema";
      schema.type = "application/ld+json";
      schema.textContent = JSON.stringify(organization);
      document.head.appendChild(schema);
    }
  }, [pathname]);
  return null;
}
