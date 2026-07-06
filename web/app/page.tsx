import ExploreCards from "@/components/ExploreCards";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import MeetBuilder from "@/components/MeetBuilder";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, lifelong learning, and natural farming.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <MeetBuilder />
      <Mission />
      <ExploreCards />
    </>
  );
}