"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryPhoto } from "./PhotoGallery";

export function ProgramPhotoTicker({ images }: { images: GalleryPhoto[] }) {
  const [holding, setHolding] = useState(false);
  const pointer = useRef<number | null>(null);
  if (!images.length) return null;
  const moving = images.length >= 3;
  function release(id: number) {
    if (pointer.current !== id) return;
    pointer.current = null;
    setHolding(false);
  }
  return <section className={`program-photo-ticker${moving ? " is-moving" : ""}${holding ? " is-held" : ""}`} aria-label="Program photo collection" tabIndex={0}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      pointer.current = event.pointerId;
      setHolding(true);
    }}
    onPointerUp={event => release(event.pointerId)}
    onPointerCancel={event => release(event.pointerId)}
    onLostPointerCapture={event => release(event.pointerId)}
    onContextMenu={event => event.preventDefault()}>
    <div className="program-ticker-track" style={{ animationDuration: `${Math.max(40, images.length * 8)}s` }}>
      {[0, ...(moving ? [1] : [])].map(copy => <div className={`program-ticker-group${copy ? " ticker-copy" : ""}`} key={copy} aria-hidden={copy ? true : undefined}>
        {images.map(photo => <figure className="program-ticker-photo" key={photo.src}>
          <Image src={photo.src} alt={copy ? "" : photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 600px) 78vw, 420px" draggable={false} />
        </figure>)}
      </div>)}
    </div>
  </section>;
}
