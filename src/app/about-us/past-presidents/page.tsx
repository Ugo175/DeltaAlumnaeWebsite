import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/layout/PageIntro";
import { pastPresidents } from "@/data/past-presidents";

export const metadata: Metadata = {
  title: "Our Past Presidents | Monroe Alumnae Chapter",
  description: "Honoring the past presidents of Monroe Alumnae Chapter and their legacy of sisterhood and service.",
};

type President = (typeof pastPresidents)[number];
function Portrait({ person }: { person: President }) {
  return <div className="legacy-portrait"><Image src={person.image} alt={person.name} width={person.width} height={person.height} style={person.frame} sizes="(max-width: 600px) 85vw, 320px" /></div>;
}

const terms = pastPresidents.filter(person => person.years).flatMap(person => {
  const years = person.years!.split(" · ");
  return years.map((year, index) => ({
    ...person,
    years: year,
    role: person.slug === "rochelle-gilbert" ? `${index === 0 ? "24th" : "27th"} Chapter President`
      : person.slug === "lavargne-gunn-ford" ? `${["13th", "18th", "22nd"][index]} Chapter President` : person.role,
  }));
}).sort((a, b) => Number(a.years.slice(0, 4)) - Number(b.years.slice(0, 4)));

const undatedPresidents = pastPresidents.filter(person => !person.years);

export default function PastPresidents() {
  return <div className="legacy-page">
    <PageIntro eyebrow="Honoring our leadership" title="Our Past Presidents." accent="A legacy of service." description="Celebrating the women whose leadership helped shape Monroe Alumnae Chapter and its enduring commitment to sisterhood and service." />
    <section className="container content-section legacy-section" aria-labelledby="past-presidents-title">
      <div className="legacy-section-heading"><p className="eyebrow section-kicker">The women who led the way</p><h2 id="past-presidents-title">Leadership through the years.</h2><p>Remembering their service. Carrying their legacy forward.</p></div>
      <ol className="legacy-timeline">
        {terms.map(person => <li className="legacy-term" key={`${person.slug}-${person.years}`}>
          <Portrait person={person} />
          <span className="legacy-marker" aria-hidden="true" />
          <div className="legacy-term-copy"><p className="legacy-years">{person.years}</p><h3>{person.name}</h3><p className="legacy-role">{person.role}</p><span className="legacy-flourish" aria-hidden="true" /></div>
        </li>)}
      </ol>
    </section>
    {undatedPresidents.length > 0 && <section className="legacy-honorees" aria-labelledby="legacy-honorees-title"><div className="container">
      <div className="legacy-section-heading"><p className="eyebrow section-kicker">An enduring sisterhood</p><h2 id="legacy-honorees-title">More women who shaped our chapter.</h2><p>Honoring the leadership and dedication of our past presidents.</p></div>
      <div className="legacy-honorees-grid">{undatedPresidents.map(person => <figure className="legacy-honoree" key={person.slug}><Portrait person={person} /><figcaption><h3>{person.name}</h3><p className="legacy-role">{person.role}</p></figcaption></figure>)}</div>
    </div></section>}
  </div>;
}
