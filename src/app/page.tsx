import { connection } from "next/server";
import { chapterToday } from "@/lib/event-visibility";
import { Hero } from "@/components/home/Hero";
import { PresidentsMessage } from "@/components/home/PresidentsMessage";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
export default async function Home() {
  await connection();
  return <div className="homepage"><Hero /><PresidentsMessage /><UpcomingEvents initialToday={chapterToday()} /></div>;
}
