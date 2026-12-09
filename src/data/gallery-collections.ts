import { galleryImages } from "./gallery";

// Chapter-supplied photographs; labels describe the visible activity without assuming event dates.
const newPhotos = [
  {
    "src": "/images/gallery/new/sisterhood-outing.jpg",
    "width": 2211,
    "height": 1648,
    "alt": "Chapter members gathered outside together"
  },
  {
    "src": "/images/gallery/new/garden-gathering.jpg",
    "width": 1838,
    "height": 1222,
    "alt": "Members posing beside a fountain in a garden"
  },
  {
    "src": "/images/gallery/new/wellness-walk.jpg",
    "width": 3024,
    "height": 4032,
    "alt": "Members together at an outdoor breast cancer awareness walk"
  },
  {
    "src": "/images/gallery/new/scholarship-recognition.jpg",
    "width": 3024,
    "height": 4032,
    "alt": "Chapter members with a scholarship award recipient on stage"
  },
  {
    "src": "/images/gallery/new/community-connections.jpg",
    "width": 1024,
    "height": 768,
    "alt": "Chapter members gathered in a community setting"
  }
];
export const galleryCollections = [
  { id: "sisterhood", title: "Sisterhood", subtitle: "Together is a beautiful place to be.", description: "Shared smiles, familiar faces, and the moments that bring our sisterhood together.", cover: newPhotos[0], position: "center 42%", backgroundPosition: "center 15%", photos: [newPhotos[0], newPhotos[1], galleryImages[1], galleryImages[5], galleryImages[10]] },
  { id: "wellness", title: "Wellness in Motion", subtitle: "Walking together. Caring together.", description: "Moments of connection, encouragement, and awareness in support of healthier communities.", cover: newPhotos[2], position: "center 47%", backgroundPosition: "center 15%", photos: [newPhotos[2]] },
  { id: "scholarship", title: "Scholarship", subtitle: "Celebrating bright futures.", description: "Recognizing achievement and celebrating the next generation through scholarship.", cover: newPhotos[3], position: "center 56%", backgroundPosition: "center 32%", photos: [newPhotos[3], { src: "/images/gallery/new/new-york-scholarship.webp", width: 1320, height: 743, alt: "Sorors presenting a recognition in New York" }] },
  { id: "community", title: "Community Moments", subtitle: "Our chapter, out in the community.", description: "A collection of chapter gatherings, celebrations, and connections across our community.", cover: galleryImages[3], position: "center", backgroundPosition: "center 25%", photos: [newPhotos[4], ...galleryImages.filter((_,i) => ![1,5,10].includes(i))] },
];
