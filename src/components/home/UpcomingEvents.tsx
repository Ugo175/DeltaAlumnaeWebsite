"use client";

import { useSyncExternalStore } from "react";
import { chapterToday, eventIsVisible } from "@/lib/event-visibility";
import Image from "next/image";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { upcomingEvents } from "@/data/events";

function subscribeToDate(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", onChange); };
}

export function UpcomingEvents({ initialToday }: { initialToday: string }) {
  const today = useSyncExternalStore(subscribeToDate, chapterToday, () => initialToday);
  const visibleEvents = upcomingEvents.filter(event => eventIsVisible(event.date, today));
  if (!visibleEvents.length) return null;
  return <section id="upcoming-events" className="upcoming-events" aria-labelledby="upcoming-events-title">
    <div className="container">
      <p className="eyebrow section-kicker">Mark your calendar</p>
      <h2 id="upcoming-events-title">Upcoming Events</h2>
      {visibleEvents.map(event => <article className="upcoming-event" key={event.id} aria-labelledby={`${event.id}-title`}>
        <div className="event-flyer-column">
          <Image className="event-flyer" src={event.image} alt={`Flyer for the ${event.title}, hosted by ${event.host}`} width={event.width} height={event.height} sizes="(max-width: 800px) 90vw, 520px" />
          <SiteLink className="button button-crimson event-register" href={event.registrationUrl} aria-label={`Register for the ${event.title}`}>Register for This Event</SiteLink>
          <p className="event-registration-note">Registration closes <time dateTime={event.deadline}>{event.deadlineLabel}</time>.</p>
        </div>
        <div className="event-information">
          <p className="eyebrow section-kicker">{event.host}</p>
          <h3 id={`${event.id}-title`}>{event.title}</h3>
          <p className="event-theme">{event.theme}</p>
          <p className="event-fact"><CalendarDays size={23} aria-hidden="true" /><time dateTime={event.date}>{event.dateLabel}</time></p>
          <p className="event-fact"><Clock3 size={23} aria-hidden="true" /><span>Rededication: {event.rededication}<br />Program: {event.program}</span></p>
          <p className="event-fact"><MapPin size={23} aria-hidden="true" /><span>{event.venue}<br />{event.address}</span></p>
          <dl className="event-details">
            <div><dt>Keynote speaker</dt><dd>{event.speaker}<br /><span>{event.speakerRole}</span></dd></div>
            <div><dt>Attire</dt><dd>{event.attire}</dd></div>
            <div><dt>Tickets</dt><dd>{event.pricing}</dd></div>
          </dl>
        </div>
      </article>)}
    </div>
  </section>;
}
