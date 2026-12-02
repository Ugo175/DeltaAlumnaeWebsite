import { ChevronDown, Mail } from "lucide-react";
import { committeeGroups } from "@/data/committees";

import { committeeEmails } from "@/data/leadership-contacts";

function CommitteeEmail({ title }: { title: string }) {
  const email = committeeEmails[title];
  if (!email) return null;
  return <a className="board-email" href={`mailto:${email}`} aria-label={`Email ${title}`}><Mail size={18} aria-hidden="true" /><span>Email</span></a>;
}

export function CommitteeChairs() {
  return <section className="committee-section" aria-labelledby="committee-chairs-title">
    <div className="container">
      <p className="eyebrow section-kicker">Leadership in service</p>
      <h2 id="committee-chairs-title">Committee Chairs & Teams</h2>
      <p className="page-copy">Meet the Sorors guiding our committees and supporting the work of Monroe Alumnae Chapter.</p>
      <div className="committee-directory">
        {committeeGroups.map(group => <details className="committee-group" key={group.id} open={group.id === "standing"}>
          <summary><span>{group.title}</span><ChevronDown size={22} aria-hidden="true" /></summary>
          <div className="committee-cards">
            {group.committees.map(committee => <article className={`committee-card${committee.initiatives ? " committee-card-wide" : ""}`} key={committee.title}>
              <h3>{committee.title}</h3>
              {committee.initiatives ? <div className="committee-program-team">
                <div><h4>Areas of service</h4><ul>{committee.initiatives.map((initiative,index) => <li key={`${initiative}-${index}`}><span>{initiative}</span><CommitteeEmail title={initiative} /></li>)}</ul></div>
                <div><h4>Program team</h4><ul>{committee.people.map(person => <li key={person}>{person}</li>)}</ul></div>
              </div> : <><ul>{committee.people.map(person => <li key={person}>{person}</li>)}</ul><CommitteeEmail title={committee.title} /></>}
            </article>)}
          </div>
        </details>)}
      </div>
    </div>
  </section>;
}
