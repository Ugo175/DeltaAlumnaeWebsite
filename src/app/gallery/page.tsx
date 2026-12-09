import type { Metadata } from "next";
import { EventGallery } from "@/components/gallery/EventGallery";
export const metadata: Metadata = { title: "Gallery | Monroe Alumnae Chapter", description: "Explore moments of sisterhood, wellness, scholarship, and community with Monroe Alumnae Chapter." };
export default function Gallery() { return <EventGallery />; }
