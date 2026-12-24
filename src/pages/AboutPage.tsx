import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Headphones, Lightbulb, Map, Network, NotebookPen, Quote, Search, Users } from "lucide-react";

const initiatives = [
  { icon: Map, title: "HBDI Resource Navigator", text: "A practical way to find services, programs and community support." },
  { icon: Headphones, title: "Podcast", text: "The Recovery Paradox brings lived experience and recovery conversations into the open." },
  { icon: BookOpen, title: "Books and written resources", text: "Published books and educational writing explore identity, grief, purpose and life after diagnosis." },
  { icon: NotebookPen, title: "Reflection materials", text: "Journals, worksheets and caregiver materials turn the initiative’s ideas into practical reflection." },
];

const dimensions = [
  { title: "Identity", text: "Making sense of who you are after life changes." },
  { title: "Grief", text: "Recognizing losses that may be real even when they are invisible." },
  { title: "Purpose", text: "Finding meaning and direction as life takes a different shape." },
  { title: "Connection", text: "Rebuilding relationships and reducing isolation." },
  { title: "Resilience", text: "Adapting and rebuilding without reducing recovery to simply pushing through." },
];

const credentialGroups = [
  {
    heading: "Professional registration and education",
    items: [
      "Registered Social Service Worker (RSSW) — OCSWSSW (registration restrictions apply)",
      "Social Service Worker Diploma — Canadore College",
    ],
  },
  {
    heading: "Professional Memberships and Affiliations",
    items: [
      "Association of Social Workers in Northern Canada (ASWNC) — Regular Member, Corey Furnival",
      "Canadian Association of Social Workers (CASW) — affiliation through ASWNC membership",
      "Ontario Brain Injury Association (OBIA) — participation in the Brain Injury Speaks Network",
    ],
  },
  {
    heading: "Professional certifications",
    items: [
      "Certified Clinical Trauma Professional (CCTP), Levels I and II",
      "Certified Grief Coach",
      "Cognitive Behavioural Therapy (CBT) Certification",
      "Neurodivergence Certification",
      "Neuropsychology Coach Certification",
      "Shame-Informed Treatment Certification",
      "Advanced Grief Counselling Certification Course — PESI",
      "Grief Work in Virtual Settings Certification — PESI",
    ],
  },
  {
    heading: "Specialized training and continuing education",
    items: [
      "Complex Trauma Training — Dr. Janina Fisher",
      "Trauma Defined: The Body Keeps the Score — Dr. Bessel van der Kolk",
      "Shame and the Disowned Self",
      "Overcoming Trauma-Related Shame and Self-Loathing — PESI",
      "Working with Somatic Components to Overcome Trauma-Related Fears of Feeling Good — PESI",
      "The Missing Stage of Grief: Anxiety in the Wake of Loss",
      "Brain Basics eLearning — Ontario Brain Injury Association",
    ],
  },
];

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-navy/70">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-navy md:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-navy/65">{intro}</p> : null}
    </div>
  );
}

export function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gray-100 py-14 md:py-20">
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-teal/10 to-transparent" />
        <div className="container relative mx-auto">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-navy/70">About HBDI</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-navy md:text-5xl">Recovery includes the person, not only the diagnosis.</h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-navy/65">Healing Beyond Diagnosis Initiative is a developing Canadian community initiative focused on the emotional side of recovery—and on the people and caregivers living through it.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SectionHeading eyebrow="1 · What HBDI Is Today" title="A growing community initiative for life beyond diagnosis" intro="HBDI develops practical, public-facing resources for people navigating brain injury, chronic illness, disability, trauma and other life-changing diagnoses. Caregiver experience is part of that picture, not an afterthought." />
          <blockquote className="border-l-4 border-orange bg-gray-50 px-7 py-6">
            <Quote className="size-7 text-orange-dark" aria-hidden="true" />
            <p className="mt-4 text-2xl font-semibold leading-snug text-navy">“When the world sees a diagnosis, we see a person fighting to be seen.”</p>
          </blockquote>
        </div>
      </section>

      <section className="bg-gray-100 py-14 md:py-20">
        <div className="container mx-auto grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="2 · Why It Exists" title="The emotional work often begins after clinical care ends" />
          <div className="space-y-5 text-lg leading-relaxed text-navy/70">
            <p>Medical care may stabilize the body while grief, identity change, isolation and uncertainty remain. Families and caregivers can carry their own invisible losses at the same time.</p>
            <p>HBDI exists to make that part of recovery easier to name, explore and discuss—without presenting its resources as diagnosis, treatment or a replacement for professional care.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="container mx-auto">
          <SectionHeading eyebrow="3 · What We’re Building" title="An accessible collection of ways to reflect, learn and connect" />
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((initiative) => {
              const Icon = initiative.icon;
              return (
                <article key={initiative.title} className="border-t border-navy/15 pt-6">
                  <Icon className="size-6 text-teal-dark" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-navy">{initiative.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{initiative.text}</p>
                </article>
              );
            })}
          </div>
          <Link to="/resources" className="mt-10 inline-flex items-center gap-2 font-semibold text-teal-dark hover:text-navy">Explore Resources &amp; Tools <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading eyebrow="4 · Community Connection and Growing Recognition" title="Built through conversations across the Ottawa Valley" intro="HBDI’s development includes community and municipal outreach across Renfrew County, including Pembroke." />
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-t-2 border-teal pt-5">
              <Network className="size-6 text-teal-dark" aria-hidden="true" />
              <h3 className="mt-3 font-bold text-navy">Health and community discussions</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">HBDI has been involved with Ottawa Valley health-system and caregiver/community-support discussions and has engaged in conversations with Ontario 211.</p>
            </div>
            <div className="border-t-2 border-orange pt-5">
              <Users className="size-6 text-orange-dark" aria-hidden="true" />
              <h3 className="mt-3 font-bold text-navy">Local outreach</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">Outreach has included community organizations, municipal services, military-family and veteran-support organizations, seniors’ services and caregiver organizations.</p>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-10">
          <h3 className="text-xl font-bold text-navy">Public listings and research connections</h3>
          <ul className="mt-4 space-y-3 text-navy/75">
            <li><a href="https://www.ovoht.ca/partners/" className="font-semibold text-teal-dark underline">Ottawa Valley Ontario Health Team — partner directory</a>: HBDI is listed among community partners.</li>
            <li><a href="https://cihr-irsc.gc.ca/e/54695.html" className="font-semibold text-teal-dark underline">CIHR — aging in the community Partner Linkage Tool</a>: HBDI is seeking academic collaborators for independent evaluation.</li>
            <li><a href="https://cihr-irsc.gc.ca/e/54631.html" className="font-semibold text-teal-dark underline">CIHR — Reimagining Acute Care Linkage Tool</a>: HBDI is seeking collaborators interested in the transition from hospital to home and community.</li>
          </ul>
          <p className="mt-4 text-sm text-navy/70">Directory listings do not establish clinical validation, CIHR funding or endorsement. HBDI's tools are non-diagnostic and intended to complement professional care.</p>
        </div>
        <div className="container mx-auto mt-10"><p className="border-l-4 border-navy/15 pl-5 text-sm italic leading-relaxed text-navy/70">These connections are described as engagement and exploration. They do not imply endorsement, funding, affiliation or formal partnership.</p></div>
      </section>

      <section className="bg-gray-100 py-14 md:py-20">
        <div className="container mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading eyebrow="5 · Beyond Diagnosis Theory" title="A framework for the parts of recovery that can be hard to see" />
              <p className="mt-5 leading-relaxed text-navy/65">Developed from lived experience, the theory recognizes the person and caregiver within a wider recovery ecosystem.</p>
              <Link to="/beyond-diagnosis-theory" className="mt-4 inline-flex items-center gap-2 font-semibold text-teal-dark underline">Explore Beyond Diagnosis Theory™ <ArrowRight className="size-4" /></Link>
              <Link to="/knowledge-centre" className="mt-3 block font-semibold text-teal-dark underline">Visit the knowledge centre</Link>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3">
              {dimensions.map((dimension, index) => (
                <div key={dimension.title} className={index === dimensions.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
                  <p className="text-xs font-bold text-orange-dark">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-bold text-navy">{dimension.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/60">{dimension.text}</p>
                </div>
              ))}
            </div>
          </div>
          <blockquote className="mt-12 border-l-4 border-teal bg-white px-7 py-6 text-xl font-semibold italic text-navy">“Recovery is not returning to who you were. Recovery is learning who you are now.”</blockquote>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-navy/70">6 · Founder and Lived Experience</p>
            <h2 className="mt-3 text-3xl font-bold text-navy">Corey Furnival, RSSW</h2>
            <p className="mt-2 font-semibold text-orange-dark">Founder, Healing Beyond Diagnosis Initiative</p>
            <a href="https://orcid.org/0009-0007-5415-3028" className="mt-4 block text-sm font-semibold text-teal-dark underline">ORCID: 0009-0007-5415-3028</a>
            <a href="https://doi.org/10.5281/zenodo.25586475" className="mt-3 block text-sm font-semibold text-teal-dark underline">Published working paper: Beyond Improvement (Version 1.0)</a>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-navy/70">
            <p>Corey’s experience of brain injury, invisible symptoms, identity change and gaps in emotional recovery support became the lived-experience foundation for HBDI.</p>
            <p>That experience supports the initiative’s work; HBDI’s focus is the broader community of individuals, caregivers and organizations trying to improve what recovery can include.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="container mx-auto">
          <SectionHeading eyebrow="7 · Credentials and Training" title="Professional qualifications and specialized training" intro="A combination of regulated professional registration, postsecondary education, certifications, and ongoing professional development informs this work." />
          <div className="mt-10 space-y-10">
            {credentialGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="text-xl font-bold text-navy">{group.heading}</h3>
                <div className="mt-4 grid gap-x-10 gap-y-1 border-t border-navy/10 sm:grid-cols-2">
                  {group.items.map((credential) => (
                    <div key={credential} className="flex items-start gap-3 border-b border-navy/10 py-4">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-dark" aria-hidden="true" />
                      <p className="text-sm font-medium leading-relaxed text-navy">{credential}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-7 text-sm leading-relaxed text-navy/60">Professional memberships and network participation listed here belong to Corey Furnival personally, not HBDI, and do not imply organizational endorsement or additional licensure. Professional training and continuing education are not equivalent to regulatory licensure. HBDI resources do not replace regulated medical, psychological, or rehabilitation care.</p>
        </div>
      </section>

      <section className="bg-gray-100 py-14 md:py-20">
        <div className="container mx-auto grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <SectionHeading eyebrow="8 · Where HBDI Is Going" title="Growing carefully, with community relevance and independent learning" />
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <p className="flex gap-3 leading-relaxed text-navy/65"><Search className="mt-1 size-5 shrink-0 text-teal-dark" aria-hidden="true" />HBDI is seeking opportunities for independent research and evaluation of its developing ideas and resources.</p>
              <p className="flex gap-3 leading-relaxed text-navy/65"><Lightbulb className="mt-1 size-5 shrink-0 text-orange-dark" aria-hidden="true" />The initiative is exploring collaboration and wider community access while keeping claims proportionate to available evidence.</p>
            </div>
          </div>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-teal-light">Connect with HBDI <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
