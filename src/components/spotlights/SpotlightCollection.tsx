"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { spotlights } from "@/data/spotlights";

// Display framing only: original artwork remains unchanged in the expanded view.
const portraitTop: Record<string, string> = {
  "astria-wilson": "-110%",
  "devaria-ponton": "-108%",
  "eleanor-smith": "-115%",
  "elizabeth-gunn-ford": "-80%",
  "jessica-welch-williams": "-110%",
  "lakeisha-bosworth": "-132%",
  "lashondra-allen-pridgett": "-90%",
  "stephanie-arvie": "-100%",
  "tamala-bailey": "-110%",
};

export function SpotlightCollection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const soror = spotlights[selected];
  return <>
    <div className="spotlight-grid">
      {spotlights.map((person,index) => <article className="soror-profile" key={person.slug}>
        <button className="soror-profile-button" onClick={() => { setSelected(index); dialog.current?.showModal(); }} aria-label={`Explore ${person.name}’s spotlight`} aria-haspopup="dialog">
          <span className="soror-profile-portrait">
            <Image src={person.recognitions[0].image} alt="" width={1080} height={1350} sizes="520px" style={{ top: portraitTop[person.slug] }} />
          </span>
          <span className="soror-profile-name">{person.name}</span>
          <span className="soror-profile-recognition">{person.recognitions[0].recognition}</span>
          {person.recognitions.length > 1 && <span className="soror-profile-additional">{person.recognitions.length} recognitions</span>}
          <span className="soror-profile-action">Explore spotlight</span>
        </button>
      </article>)}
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
