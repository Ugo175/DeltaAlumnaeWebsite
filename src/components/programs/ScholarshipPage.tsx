import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Mail, Check, ArrowUpRight } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { ScholarshipSlideshow } from "@/components/gallery/ScholarshipSlideshow";
import { scholarship } from "@/data/scholarship";

export function ScholarshipPage() {
  return <div className="scholarship-page">
    <header className="scholarship-masthead">
      <Image src="/images/programs/scholarship-03.jpg" alt="" fill sizes="100vw" preload />
      <div className="container"><Link className="scholarship-back" href="/programs"><ArrowLeft size={17} aria-hidden="true" /> Programs & Events</Link><p className="eyebrow">Monroe Alumnae Chapter</p><h1>Scholarships<span aria-hidden="true">Scholarships</span></h1></div>
    </header>
    <section className="container scholarship-editorial">
      <div className="scholarship-editorial-copy"><p className="eyebrow section-kicker">An investment in possibility</p><h2>Bright minds.<br /><em>Brighter futures.</em></h2><p className="scholarship-lead">Every next chapter begins with an opportunity.</p><p>Monroe Alumnae Chapter supports local students as they pursue education beyond high school. We celebrate their academic accomplishments, leadership, and commitment to serving others.</p><a className="scholarship-round-link" href="#scholarship-application"><span>Application<br />Information</span><ArrowUpRight size={28} aria-hidden="true" /></a></div>
      <div className="scholarship-photo-story"><figure><Image src="/images/programs/scholarship-03.jpg" alt="Monroe Alumnae Chapter members celebrating students at a scholarship presentation" width={1024} height={768} sizes="(max-width:800px) 90vw, 650px" /></figure><div className="scholarship-photo-seal" aria-hidden="true" /></div>
    </section>
    <nav className="scholarship-jump" aria-label="Scholarship page sections"><div className="container"><a href="#scholarship-eligibility"><small>01</small> Eligibility</a><a href="#scholarship-checklist"><small>02</small> What to Prepare</a><a href="#scholarship-application"><small>03</small> Application</a><a href="#scholarship-faqs"><small>04</small> FAQs</a></div></nav>
    <section className="scholarship-eligibility" id="scholarship-eligibility" aria-labelledby="scholarship-eligibility-title"><div className="container">
      <p className="eyebrow section-kicker">Before you begin</p><h2 id="scholarship-eligibility-title">Who can apply?</h2><p className="scholarship-cycle-note">These requirements reflect the 2026 application. Confirm future-cycle requirements with the Scholarship Committee.</p>
      <div className="scholarship-eligibility-layout"><ul className="scholarship-criteria">{scholarship.eligibility.map(item => <li key={item}><Check size={20} aria-hidden="true" /><span>{item}</span></li>)}</ul><div className="scholarship-pathways">{scholarship.pathways.map(pathway => <article key={pathway.title}><GraduationCap size={26} aria-hidden="true" /><h3>{pathway.title}</h3><p>{pathway.requirement}</p></article>)}</div></div>
    </div></section>
    <section className="container content-section scholarship-application-layout">
      <div id="scholarship-checklist"><p className="eyebrow section-kicker">Prepare with confidence</p><h2>Build your application packet.</h2><p className="scholarship-preparation-note">Explore each item before preparing your materials for a future cycle.</p><div className="scholarship-document-list">{scholarship.documents.map((item,index) => <details key={item}><summary><span className="scholarship-document-number">{String(index+1).padStart(2,"0")}</span>{["High school transcript", "ACT or SAT scores", "Your autobiography", "Academic recommendation", "Community service recommendation", "Signed certification"][index]}<span className="scholarship-document-plus" aria-hidden="true">+</span></summary><p>{item}</p></details>)}</div></div>
      <aside id="scholarship-application" className="scholarship-apply" aria-labelledby="scholarship-apply-title"><GraduationCap className="scholarship-apply-emblem" size={140} aria-hidden="true" /><span className="scholarship-status">2026 Cycle Closed</span><h2 id="scholarship-apply-title">Plan your next step.</h2><p>The 2026 application deadline was <time dateTime={scholarship.deadline}>{scholarship.deadlineLabel}</time>.</p><p>Future application dates will be shared here when announced.</p><SiteLink className="button scholarship-form-button" href={scholarship.applicationUrl} aria-label="View the 2026 scholarship application form">View the 2026 Form</SiteLink><div className="scholarship-apply-contact"><Mail size={22} aria-hidden="true" /><div><h3>Questions about scholarships?</h3><a href={`mailto:${scholarship.email}`}>{scholarship.email}</a></div></div></aside>
    </section>
    <section id="scholarship-faqs" className="scholarship-faq-section"><div className="container scholarship-faq-layout"><div><p className="eyebrow section-kicker">A little guidance</p><h2>Frequently asked questions.</h2><p>For individual questions, connect with our Scholarship Committee.</p><a className="text-link" href={`mailto:${scholarship.email}`}>Email the Scholarship Committee</a></div><div>{scholarship.faqs.map(faq => <details className="scholarship-faq" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <section className="scholarship-promise"><div className="container"><p className="eyebrow">Scholarship. Leadership. Service.</p><h2>Your ambition.<br /><em>Our encouragement.</em></h2><p>We are proud to stand alongside the next generation as they take their next step.</p></div></section>
    <section className="scholarship-memories" aria-labelledby="scholarship-memories-title"><div className="container">
      <div className="scholarship-memories-heading"><div><p className="eyebrow section-kicker">The people behind the purpose</p><h2 id="scholarship-memories-title">Moments that<br /><em>make us proud.</em></h2></div><p>Celebrating our students, our sisterhood, and the opportunities we help create together.</p></div>
      <ScholarshipSlideshow />
    </div></section>
  </div>;
}
