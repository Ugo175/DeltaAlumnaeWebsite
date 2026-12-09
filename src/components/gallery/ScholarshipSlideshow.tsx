"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { programPhotos } from "@/data/program-photos";

const photos = [programPhotos.scholarship[2], programPhotos.scholarship[1], programPhotos.scholarship[3], programPhotos.scholarship[0]];

export function ScholarshipSlideshow() {
  const [active, setActive] = useState(0);
  const [holding, setHolding] = useState(false);
  const pointer = useRef<number | null>(null);

  useEffect(() => {
    if (holding) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActive(index => (index + 1) % photos.length);
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, [active, holding]);

  function release(id: number) {
    if (pointer.current !== id) return;
    pointer.current = null;
    setHolding(false);
  }

  return <div className={`scholarship-slideshow${holding ? " is-held" : ""}`} aria-label="Scholarship photographs" aria-roledescription="slideshow"
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer.current = event.pointerId;
      event.currentTarget.setPointerCapture(event.pointerId);
      setHolding(true);
    }}
    onPointerUp={event => release(event.pointerId)} onPointerCancel={event => release(event.pointerId)} onLostPointerCapture={event => release(event.pointerId)} onContextMenu={event => event.preventDefault()}>
    {photos.map((photo,index) => <div className={`scholarship-slide${active === index ? " is-active" : ""}`} key={photo.src} aria-hidden={active !== index}>
      <Image className="scholarship-slide-atmosphere" src={photo.src} alt="" fill sizes="100vw" draggable={false} />
      <Image className="scholarship-slide-photo" src={photo.src} alt={photo.alt} fill sizes="(max-width:800px) 100vw, 1200px" draggable={false} />
    </div>)}
  </div>;
}
