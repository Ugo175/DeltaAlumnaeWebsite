"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCollections } from "@/data/gallery-collections";

export function EventGallery() {
  const [active, setActive] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [holding, setHolding] = useState(false);
  const [focused, setFocused] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const collectionRef = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = galleryCollections[active % galleryCollections.length];
  const photos = galleryCollections.filter(group => group.id === filter).flatMap(group => group.photos.map(photo => ({...photo, category: group.title})));
  const photo = photos[photoIndex] || photos[0] || {...selected.cover, category: selected.title};
  const movePhoto = (direction: number) => setPhotoIndex(index => (index + direction + photos.length) % photos.length);

  useEffect(() => {
    if (holding || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setAnimate(true); setActive(index => index + 1); }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [active, holding, focused]);

  return <>
    <section className={`event-gallery-stage${holding || focused ? " is-paused" : ""}`} aria-label="Explore chapter photo collections" aria-roledescription="carousel"
      onFocus={event => setFocused((event.target as HTMLElement).matches(":focus-visible"))} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerDown={() => setHolding(true)} onPointerUp={() => setHolding(false)} onPointerCancel={() => setHolding(false)} onPointerLeave={() => setHolding(false)}>
      {galleryCollections.map((group,index) => <div className={`event-gallery-backdrop${index === active % galleryCollections.length ? " is-active" : ""}`} key={group.id} aria-hidden="true"><Image src={group.cover.src} alt="" fill sizes="100vw" preload={index === 0} style={{objectPosition:group.backgroundPosition}} /></div>)}
      <div className="event-gallery-shade" />
      <div className="container event-gallery-content">
        <div className="event-gallery-story" key={selected.id}>
          <p className="eyebrow">Our chapter in photographs</p><h1>{selected.title}</h1><p className="event-gallery-subtitle">{selected.subtitle}</p><p className="event-gallery-description">{selected.description}</p>
          <button className="button event-gallery-explore" onClick={() => {setPhotoIndex(0);setFilter(selected.id);requestAnimationFrame(() => collectionRef.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"}));}}>Explore This Collection</button>
        </div>
        <div className="event-gallery-deck">
          <div className="event-gallery-deck-window"><div className={`event-gallery-previews${animate ? "" : " is-resetting"}`} style={{transform:`translateX(calc(-${active} * (100% + var(--gallery-deck-gap)) / 3))`}} onTransitionEnd={event => {if(event.target === event.currentTarget && active >= galleryCollections.length) {setAnimate(false);setActive(0);}}}>
            {[...galleryCollections,...galleryCollections.slice(0,3)].map((group,index) => <button key={`${group.id}-${index}`} tabIndex={index >= active && index < active+3 ? 0 : -1} aria-hidden={index < active || index >= active+3} className={`event-gallery-preview${index === active ? " is-selected" : ""}`} onClick={() => {setAnimate(true);setActive(index % galleryCollections.length);setFilter(null);}} aria-label={`Show ${group.title} collection`} aria-pressed={index === active}>
              <Image src={group.cover.src} alt="" fill sizes="200px" style={{objectPosition:group.position}} />
              <span className="event-gallery-preview-label">{group.title}<small>{group.photos.length} {group.photos.length === 1 ? "photo" : "photos"}</small></span>
            </button>)}
          </div></div>
        </div>
      </div>
    </section>
    <section hidden={!filter} ref={collectionRef} className="container content-section gallery-collection-section" aria-labelledby="gallery-collection-title">
      <p className="eyebrow section-kicker">Sisterhood, captured</p><h2 id="gallery-collection-title">{galleryCollections.find(group => group.id === filter)?.title}</h2>

      <div className="event-photo-grid">{photos.map((item,index) => <button key={item.src} className="event-photo-tile" onClick={() => {setPhotoIndex(index);dialog.current?.showModal();}} aria-label={`View ${item.alt}`} aria-haspopup="dialog">
        <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width:600px) 90vw, (max-width:960px) 45vw, 30vw" />
        <span className="event-photo-tag">{item.category}<small>View photo</small></span>
      </button>)}</div>
    </section>
    <dialog ref={dialog} className="event-gallery-dialog" aria-label="Chapter photographs" onKeyDown={event => {if(event.key === "ArrowRight") movePhoto(1); if(event.key === "ArrowLeft") movePhoto(-1);}}>
      <button className="event-gallery-close" onClick={() => dialog.current?.close()} aria-label="Close photo viewer"><X aria-hidden="true" /></button>
      <div className="event-gallery-full-photo"><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="95vw" /></div>
      <div className="event-gallery-viewer-controls"><button aria-label="Previous photograph" onClick={() => movePhoto(-1)}><ChevronLeft aria-hidden="true" /></button><span>{photo.category}</span><button aria-label="Next photograph" onClick={() => movePhoto(1)}><ChevronRight aria-hidden="true" /></button></div>
    </dialog>
  </>;
}
