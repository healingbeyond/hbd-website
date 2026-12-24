import { Link, useLocation } from "react-router-dom";
import { knowledge, theoryReferences } from "@/seo/knowledge";

export function KnowledgePage() {
  const path = useLocation().pathname.replace(/\/+$/, "");
  const item = knowledge.find(entry => "/" + entry[0] === path);
  if (!item) return null;
  const theory = path === "/beyond-diagnosis-theory";
  const hub = path === "/knowledge-centre";
  return (
    <div className="bg-cream">
      <section className="bg-gray-100 py-12 md:py-16">
        <div className="container mx-auto max-w-4xl">
          <Link to={hub ? "/about" : "/knowledge-centre"} className="font-semibold text-teal-dark hover:underline">{hub ? "About HBDI" : "Knowledge centre"}</Link>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy md:text-5xl">{item[1]}</h1>
          <p className="mt-4 text-lg leading-relaxed text-navy/70">{item[2]}</p>
          <p className="mt-4 text-sm text-navy/70">Developed by <Link to="/about" className="font-semibold text-teal-dark underline">Corey Furnival</Link> · Published by Healing Beyond Diagnosis Initiative (HBDI)</p>
        </div>
      </section>
      <section className="container mx-auto max-w-4xl py-10 md:py-14">
        <article className="space-y-8">
          <p className="text-lg leading-relaxed text-navy/80">{item[3]}</p>
          {theory && <section aria-labelledby="working-paper" className="space-y-4 rounded-xl border border-navy/15 bg-white p-6">
            <h2 id="working-paper" className="text-2xl font-bold text-navy">Published working paper</h2>
            <p className="font-semibold text-navy">Beyond Improvement: Rethinking Recovery, Identity, and Personal Autonomy Following Life-Changing Conditions</p>
            <p className="text-sm text-navy/70">Corey Furnival · December 23, 2026 · Version 1.0 · Zenodo · Open access</p>
            <p className="leading-relaxed text-navy/80">This conceptual working paper presents the expanded Beyond Diagnosis Theory™ for scholarly discussion and independent evaluation. It is not peer-reviewed or clinically validated. The theory, HBDI's practical reflection tools and any future research are distinct; publication does not establish the effectiveness of the framework or its tools.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="https://doi.org/10.5281/zenodo.25586475" className="rounded-xl bg-teal px-5 py-3 font-semibold text-navy hover:bg-teal-light">Read or download the paper on Zenodo</a>
              <a href="https://orcid.org/0009-0007-5415-3028" className="font-semibold text-teal-dark underline">Corey Furnival's ORCID profile</a>
            </div>
            <p className="break-words text-sm text-navy/80"><strong>DOI:</strong> <a href="https://doi.org/10.5281/zenodo.25586475" className="text-teal-dark underline">10.5281/zenodo.25586475</a></p>
            <div className="border-t border-navy/10 pt-4 text-sm leading-relaxed text-navy/80">
              <h3 className="mb-2 font-bold text-navy">Suggested citation (APA)</h3>
              <p>Furnival, C. (2026). <cite>Beyond improvement: Rethinking recovery, identity, and personal autonomy following life-changing conditions</cite> (Version 1.0) [Working paper]. Zenodo. <a href="https://doi.org/10.5281/zenodo.25586475" className="break-words text-teal-dark underline">https://doi.org/10.5281/zenodo.25586475</a></p>
              <p className="mt-3">Licensed under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" className="text-teal-dark underline">CC BY-NC-ND 4.0</a>. The licence applies to the paper, not HBDI's assessment tools or branded assets.</p>
            </div>
          </section>}
          {item[4].map(([heading, body]) => <section key={heading} className="space-y-3"><h2 className="text-2xl font-bold text-navy">{heading}</h2><p className="leading-relaxed text-navy/80">{body}</p></section>)}
          {theory && <section className="space-y-3">
            <h2 className="text-2xl font-bold text-navy">Selected research and conceptual background</h2>
            <p className="leading-relaxed text-navy/80">These readings explore related concepts across different populations and disciplines. They provide context for the developing framework, not independent evidence that Beyond Diagnosis Theory™ works.</p>
            <ul className="list-disc space-y-3 pl-6">{theoryReferences.map(([label, href]) => <li key={href}><a href={href} className="font-semibold text-teal-dark underline hover:no-underline">{label}</a></li>)}</ul>
          </section>}
          <section>
            <h2 className="text-2xl font-bold text-navy">{hub ? "Explore the frameworks and resources" : "Related information"}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">{item[5].map(([label, href]) => <Link key={href} to={href} className="rounded-xl border border-navy/10 bg-white p-5 font-semibold text-teal-dark hover:border-teal hover:underline focus-visible:ring-2 focus-visible:ring-teal">{label} →</Link>)}</div>
          </section>
          <aside className="rounded-xl border border-navy/15 p-5 text-sm leading-relaxed text-navy/75">HBDI frameworks and resources are educational and reflective, not clinical or diagnostic. They are not intended to diagnose, confirm or rule out conditions or replace professional care. Assessment results and AI-assisted interpretations are not diagnoses. Independent evaluation of developing tools is being pursued.</aside>
        </article>
      </section>
    </div>
  );
}
