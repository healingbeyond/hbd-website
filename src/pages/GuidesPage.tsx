import { Link, useLocation } from "react-router-dom";
import { guides } from "@/seo/guides";

export function GuidesPage() {
  const path = useLocation().pathname.replace(/\/+$/, "");
  const guide = guides.find(item => "/" + item[0] === path);
  return (
    <div className="bg-cream">
      <section className="bg-gray-100 py-12 md:py-16">
        <div className="container mx-auto max-w-4xl">
          <Link to={guide ? "/guides" : "/resources"} className="font-semibold text-teal-dark hover:underline">{guide ? "All recovery guides" : "Resources & tools"}</Link>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy md:text-5xl">{guide ? guide[1] : "Emotional recovery and caregiver guides"}</h1>
          <p className="mt-4 text-lg leading-relaxed text-navy/70">{guide ? guide[2] : "Free, practical reading for life after diagnosis, injury, disability and changing caregiver roles. Created by Healing Beyond Diagnosis Initiative (HBDI), based in Renfrew County, Ontario."}</p>
        </div>
      </section>
      <section className="container mx-auto max-w-4xl py-10 md:py-14">
        {guide ? (
          <article className="space-y-8">
            <p className="text-lg leading-relaxed text-navy/80">{guide[3]}</p>
            {guide[4].map(([heading, body]) => (
              <section key={heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-navy">{heading}</h2>
                <p className="leading-relaxed text-navy/80">{body}</p>
              </section>
            ))}
            <section className="rounded-2xl border border-navy/10 bg-white p-6">
              <h2 className="text-2xl font-bold text-navy">Explore resources and further reading</h2>
              <ul className="mt-4 space-y-3">
                {guide[5].map(([label, href]) => <li key={href}>{href.startsWith("https:") || href.endsWith(".pdf") || href.endsWith(".html") ? <a href={href} className="font-semibold text-teal-dark underline underline-offset-4">{label}</a> : <Link to={href} className="font-semibold text-teal-dark underline underline-offset-4">{label}</Link>}</li>)}
              </ul>
            </section>
            <aside className="rounded-xl border border-navy/15 p-5 text-sm leading-relaxed text-navy/75">
              <p>These resources are educational and reflective. They are not diagnostic, do not determine eligibility for services and do not replace medical, rehabilitation or mental health care. Talk to a qualified professional about health concerns. If you need urgent medical assistance, contact emergency services.</p>
              <p className="mt-3">Published by <Link to="/about" className="font-semibold text-teal-dark underline">Healing Beyond Diagnosis Initiative</Link>. <Link to="/contact" className="font-semibold text-teal-dark underline">Contact HBDI</Link> for resource information.</p>
            </aside>
            <section>
              <h2 className="text-2xl font-bold text-navy">Related guides</h2>
              <ul className="mt-4 space-y-3">{guides.filter(item => item[0] !== guide[0]).map(item => <li key={item[0]}><Link to={"/" + item[0]} className="font-semibold text-teal-dark hover:underline">{item[1]}</Link></li>)}</ul>
            </section>
          </article>
        ) : <div className="grid gap-4 sm:grid-cols-2">{guides.map(item => <Link key={item[0]} to={"/" + item[0]} className="rounded-2xl border border-navy/10 bg-white p-6 transition hover:border-teal focus-visible:ring-2 focus-visible:ring-teal"><h2 className="text-xl font-bold text-navy">{item[1]}</h2><p className="mt-2 leading-relaxed text-navy/70">{item[2]}</p><span className="mt-4 block font-semibold text-teal-dark">Read guide →</span></Link>)}</div>}
      </section>
    </div>
  );
}
