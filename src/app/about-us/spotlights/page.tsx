import { connection } from "next/server";
import { chapterToday } from "@/lib/event-visibility";
import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { SpotlightCollection } from "@/components/spotlights/SpotlightCollection";

export const metadata: Metadata = {
  title: "Soror Spotlight | Monroe Alumnae Chapter",
  description: "Celebrating the achievements, leadership, and service of Monroe Alumnae Chapter Sorors.",
};

export default async function SororSpotlight() {
  await connection();
  return <>
    <PageIntro eyebrow="Celebrating our Sorors" title="Soror Spotlight." accent="Their stories. Our pride." description="Recognizing the achievements, leadership, and community contributions of the women of Monroe Alumnae Chapter." />
    <section className="container content-section" aria-labelledby="spotlight-title">
      <p className="eyebrow section-kicker">2026 Spotlight Collection</p>
      <h2 id="spotlight-title">Excellence in our sisterhood.</h2>
      <SpotlightCollection initialToday={chapterToday()} />
    </section>
  </>;
}
