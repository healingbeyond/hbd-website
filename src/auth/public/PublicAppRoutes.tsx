import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { ConvexProvider } from "convex/react";
import { convex } from "../convexClient";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { BdrsPage } from "@/pages/BdrsPage";
import { StephSaraPage } from "@/pages/StephSaraPage";
import { ToolPage } from "@/pages/ToolPage";
import { PodcastPage } from "@/pages/PodcastPage";
import { ResourcesPage } from "@/pages/ResourcesPage";
import { ContactPage } from "@/pages/ContactPage";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { GuidesPage } from "@/pages/GuidesPage";
import { guidePaths } from "@/seo/guides";
import { KnowledgePage } from "@/pages/KnowledgePage";
import { knowledgePaths } from "@/seo/knowledge";
import { PageMetadata } from "@/seo/PageMetadata";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicShell() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <PageMetadata />
      <Navbar />
      <main className="flex-1 flex flex-col pt-16 md:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export function PublicAppRoutes() {
  return (
    <ConvexProvider client={convex}>
      <Routes>
        <Route element={<PublicShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/bdrs" element={<BdrsPage />} />
          <Route path="/steph-sara" element={<StephSaraPage />} />
          <Route path="/assessments" element={<Navigate to="/resources" replace />} />
          <Route path="/assessments/five-pillars" element={<Navigate to="/bdrs" replace />} />
          <Route path="/assessments/caregiver" element={<Navigate to="/bdrs" replace />} />
          <Route path="/assessments/:toolId" element={<ToolPage />} />
          <Route path="/podcast" element={<PodcastPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/bdra" element={<Navigate to="/bdrs" replace />} />
          <Route path="/resources/five-pillars" element={<Navigate to="/bdrs" replace />} />
          <Route path="/resources/caregiver" element={<Navigate to="/bdrs" replace />} />
          <Route path="/resources/:toolId" element={<ToolPage />} />
          {knowledgePaths.map(path => <Route key={path} path={path} element={<KnowledgePage />} />)}
          {guidePaths.map(path => <Route key={path} path={path} element={<GuidesPage />} />)}
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ConvexProvider>
  );
}
