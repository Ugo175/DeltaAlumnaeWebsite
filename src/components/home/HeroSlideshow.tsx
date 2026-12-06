"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { heroPhotos } from "@/data/homepage";

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [held, setHeld] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || held || focused || heroPhotos.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActive(index => index + 1);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [active, hovered, held, focused]);

  return <figure className="hero-photo">
    <div className={`hero-photo-blend hero-slideshow${hovered || held || focused ? " is-paused" : ""}`} role="region" aria-roledescription="carousel" aria-label="Chapter group photographs"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerDown={event => { if (!(event.target as HTMLElement).closest("button")) { setHeld(true); event.currentTarget.setPointerCapture(event.pointerId); } }}
      onPointerUp={() => setHeld(false)} onPointerCancel={() => setHeld(false)} onLostPointerCapture={() => setHeld(false)}
      onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); setActive(index => (index + (event.key === "ArrowLeft" ? -1 : 1) + heroPhotos.length) % heroPhotos.length); } }}>
      {heroPhotos.map((photo, index) => <div className={`hero-slide${index === active % heroPhotos.length ? " is-active" : ""}`} key={photo.src} aria-hidden={index !== active % heroPhotos.length}>
        <Image key={Math.floor((active - index) / heroPhotos.length)} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="100vw" preload={index === 0} loading={index === 0 ? undefined : "eager"} draggable={false} />
      </div>)}

    </div>
    <figcaption className="hero-caption">Our chapter. Our community. Our commitment.</figcaption>
  </figure>;
}
