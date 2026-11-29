"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryPhoto } from "./PhotoGallery";

export function ProgramCarousel({ images }: { images: GalleryPhoto[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  if (!images.length) return null;

  function move(direction: number) {
    const viewport = track.current;
    if (!viewport) return;
    const index = Math.max(0, Math.min(images.length - 1, active + direction));
    const slide = viewport.children[index] as HTMLElement;
    viewport.scrollTo({ left: slide.offsetLeft - viewport.offsetLeft - (viewport.clientWidth - slide.clientWidth) / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <section className="program-carousel" aria-label="Program photographs" aria-roledescription="carousel" onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }}>
    <div className="program-carousel-track" ref={track} tabIndex={0} aria-label="Photographs; swipe or use the arrow keys to browse" onScroll={() => {
      const viewport = track.current;
      if (!viewport) return;
      const center = viewport.scrollLeft + viewport.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(viewport.children).forEach((child, index) => {
        const slide = child as HTMLElement;
        const delta = Math.abs(slide.offsetLeft - viewport.offsetLeft + slide.clientWidth / 2 - center);
        if (delta < distance) { nearest = index; distance = delta; }
      });
      setActive(nearest);
    }}>
      {images.map((photo, index) => <figure className={`program-carousel-slide${index === active ? " is-active" : ""}`} key={photo.src} role="group" aria-roledescription="slide" aria-label={`Photo ${index + 1} of ${images.length}`}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 600px) 75vw, 850px" draggable={false} />
      </figure>)}
    </div>
    {images.length > 1 && <>
      <button className="program-carousel-arrow previous" aria-label="Previous program photo" disabled={active === 0} onClick={() => move(-1)}><ChevronLeft size={28} aria-hidden="true" /></button>
      <button className="program-carousel-arrow next" aria-label="Next program photo" disabled={active === images.length - 1} onClick={() => move(1)}><ChevronRight size={28} aria-hidden="true" /></button>
    </>}
  </section>;
}
