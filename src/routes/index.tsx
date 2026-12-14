import { createFileRoute } from "@tanstack/react-router";
import { Threshold } from "@/components/home/Threshold";
import { ThreeDoors } from "@/components/home/ThreeDoors";
import { WorkBehind } from "@/components/home/WorkBehind";
import { TechScene } from "@/components/home/TechScene";
import { HouseScene } from "@/components/home/HouseScene";
import { GrowthScene } from "@/components/home/GrowthScene";
import { Invitation } from "@/components/home/Invitation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auradeck — For the work behind the work" },
      { name: "description", content: "An ecosystem for therapists: practice management, House of Therapists and professional development in one world." },
      { property: "og:title", content: "Auradeck — For the work behind the work" },
      { property: "og:description", content: "Technology. Connection. Growth. A professional world built around therapists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Threshold />
      <ThreeDoors />
      <WorkBehind />
      <TechScene />
      <HouseScene />
      <GrowthScene />
      <Invitation />
    </>
  );
}
