import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { BdrsPage } from "@/pages/BdrsPage";
import { StephSaraPage } from "@/pages/StephSaraPage";
import { PodcastPage } from "@/pages/PodcastPage";
import { ResourcesPage } from "@/pages/ResourcesPage";
import { ContactPage } from "@/pages/ContactPage";
import { GuidesPage } from "@/pages/GuidesPage";
import { guidePaths } from "./guides";
import { KnowledgePage } from "@/pages/KnowledgePage";
import { knowledgePaths } from "./knowledge";
import { type PublicPath } from "./pages";
export { organization, pages, siteUrl } from "./pages";

const components: Record<string, ComponentType> = {
  "/": HomePage,
  "/about": AboutPage,
  "/bdrs": BdrsPage,
  "/steph-sara": StephSaraPage,
  "/resources": ResourcesPage,
  "/podcast": PodcastPage,
  "/contact": ContactPage,
  ...Object.fromEntries(knowledgePaths.map(path => [path, KnowledgePage])),
  ...Object.fromEntries(guidePaths.map(path => [path, GuidesPage])),
};

export function renderPublicPage(path: PublicPath) {
  const Page = components[path];
  return renderToString(
    <StaticRouter location={path}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col pt-16 md:pt-20"><Page /></main>
        <Footer />
      </div>
    </StaticRouter>,
  );
}
