import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageIntro } from "@/components/layout/PageIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { destinations } from "@/config/navigation";
import { boardMembers } from "@/data/eboard";
import { VicePresidentsWelcome } from "@/components/programs/VicePresidentsWelcome";
import { CommitteeChairs } from "@/components/leadership/CommitteeChairs";
import { leadershipEmails } from "@/data/leadership-contacts";
import { president } from "@/data/president";

const leadershipPortrait = { image: "/images/eboard/dr-latina-s-johnson-leadership.png", width: 1127, height: 1395 };

export const metadata: Metadata = {
  title: "Meet Our Executive Board | Monroe Alumnae Chapter",
  description: "A welcome from Dr. LaTina S. Johnson, President of Monroe Alumnae Chapter.",
};

export default function Eboard() {
  return <div className="eboard-page">
    <PageIntro eyebrow="Our chapter leadership" title="Meet Our Executive Board." accent="Leading with sisterly spirit." description="Get to know the leadership of Monroe Alumnae Chapter." />
    <section className="president-section" aria-labelledby="eboard-president-title">
      <div className="container eboard-welcome">
        <figure className="president-portrait">
          <Image src={leadershipPortrait.image} alt={`${president.name}, Monroe Alumnae Chapter President`} width={leadershipPortrait.width} height={leadershipPortrait.height} sizes="(max-width: 700px) 85vw, 320px" />
          <figcaption><strong>{president.name}</strong><span>Chapter President</span></figcaption>
        </figure>
        <div className="president-message">
          <p className="eyebrow">A message from our president</p>
          <h2 id="eboard-president-title">President’s welcome</h2>
          <p className="president-greeting">{president.greeting}</p>
          {president.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <p>{president.closing}<br /><em className="president-signature">{president.name}</em></p>
          <div className="president-links"><SiteLink className="text-link" href={destinations.national}>About Delta <ArrowUpRight size={16} aria-hidden="true" /></SiteLink><SiteLink className="text-link" href={destinations.region}>Southwest Region <ArrowUpRight size={16} aria-hidden="true" /></SiteLink></div>
        </div>
      </div>
    </section>
    <VicePresidentsWelcome />
    <section className="container content-section" aria-labelledby="board-members-title">
      <p className="eyebrow section-kicker">Service through leadership</p>
      <h2 id="board-members-title">Our Executive Board</h2>
      <div className="eboard-grid">
        {[{ name: president.name, role: "President", image: leadershipPortrait.image, width: leadershipPortrait.width, height: leadershipPortrait.height }, ...boardMembers].map(member => <figure className="eboard-card" key={member.name}>
          <div className="eboard-photo"><Image src={member.image} alt={member.name} width={member.width} height={member.height} sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 30vw" /></div>
          <figcaption><h3>{member.name}</h3><p>{member.role}</p>
            {leadershipEmails[member.role] && <a className="board-email" href={`mailto:${leadershipEmails[member.role]}`} aria-label={`Email ${member.name}, ${member.role}`}><Mail size={18} aria-hidden="true" /><span>Email</span></a>}
          </figcaption>
        </figure>)}
      </div>
    </section>
    <CommitteeChairs />
  </div>;
}
