"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { chapterToday } from "@/lib/event-visibility";
import { featuredSpotlightIndex } from "@/lib/spotlight-rotation";
import { spotlights } from "@/data/spotlights";

// Display framing only: original artwork remains unchanged in the expanded view.
const portraitFrames: Record<string, { width: string; left: string; top: string }> = {
  "astria-wilson": {
    "width": "131.95%",
    "left": "16.74%",
    "top": "-50.30%"
  },
  "devaria-ponton": {
    "width": "204.87%",
    "left": "-13.80%",
    "top": "-76.79%"
  },
  "eleanor-smith": {
    "width": "202.08%",
    "left": "-15.29%",
    "top": "-76.76%"
  },
  "elizabeth-gunn-ford": {
    "width": "286.31%",
    "left": "-37.85%",
    "top": "-85.54%"
  },
  "jessica-welch-williams": {
    "width": "160.22%",
    "left": "-1.82%",
    "top": "-63.02%"
  },
  "lakeisha-bosworth": {
    "width": "95.95%",
    "left": "15.89%",
    "top": "-31.93%"
  },
  "lashondra-allen-pridgett": {
    "width": "238.81%",
    "left": "-32.80%",
    "top": "-74.63%"
  },
  "stephanie-arvie": {
    "width": "263.89%",
    "left": "-40.79%",
    "top": "-92.85%"
  },
  "tamala-bailey": {
    "width": "238.67%",
    "left": "-27.09%",
    "top": "-103.98%"
  }
};

function subscribeToCalendar(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", onChange); };
}

export function SpotlightCollection({ initialToday }: { initialToday: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const soror = spotlights[selected];
  const today = useSyncExternalStore(subscribeToCalendar, chapterToday, () => initialToday);
  const featuredIndex = featuredSpotlightIndex(today, spotlights.length);
  const profile = (index: number, featured = false) => {
    const person = spotlights[index];
    return <article className={`soror-profile${featured ? " soror-feature" : ""}`} key={person.slug}>
      <button className="soror-profile-button" onClick={() => { setSelected(index); dialog.current?.showModal(); }} aria-label={`Explore ${person.name}’s spotlight`} aria-haspopup="dialog">
        <span className="soror-profile-portrait"><Image src={person.recognitions[0].image} alt="" width={1080} height={1350} sizes={featured ? "(max-width: 700px) 80vw, 340px" : "220px"} style={portraitFrames[person.slug]} /></span>
        <span className="soror-profile-copy">
          {featured && <span className="soror-feature-label">Featured Soror</span>}
          <span className="soror-profile-name">{person.name}</span>
          <span className="soror-profile-recognition">{person.recognitions[0].recognition}</span>
          {person.recognitions.length > 1 && <span className="soror-profile-additional">{person.recognitions.length} recognitions</span>}
          <span className="soror-profile-action">Explore spotlight</span>
        </span>
      </button>
    </article>;
  };
  return <>
    {profile(featuredIndex, true)}
    <div className="spotlight-gallery-heading"><span aria-hidden="true" /><h3>Celebrating our Sorors</h3><span aria-hidden="true" /></div>
    <div className="spotlight-portrait-gallery">
      {spotlights.map((_, index) => index !== featuredIndex ? profile(index) : null)}
    </div>
    <dialog className="spotlight-dialog" ref={dialog} aria-labelledby="expanded-spotlight-name" onClick={event => { if (event.target === event.currentTarget) {
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
    } }}>
      <div className="spotlight-dialog-toolbar"><p className="eyebrow section-kicker">Soror Spotlight</p><button autoFocus onClick={() => dialog.current?.close()} aria-label="Close spotlight"><X size={24} aria-hidden="true" /></button></div>
      <h2 id="expanded-spotlight-name">{soror.name}</h2>
      {soror.recognitions.map(recognition => <section className="spotlight-recognition-detail" key={recognition.image}>
        <h3>{recognition.recognition}</h3>
        <Image src={recognition.image} alt={`Original chapter spotlight recognizing ${soror.name}: ${recognition.recognition}`} width={recognition.width} height={recognition.height} sizes="(max-width: 700px) 85vw, 560px" />
      </section>)}
    </dialog>
  </>;
}
