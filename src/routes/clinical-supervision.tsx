import { createFileRoute } from "@tanstack/react-router";
import { LearningPage } from "@/components/lovable/LearningPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clinical-supervision")({
  head: () => pageHead("Professional Development", "Clinical supervision, workshops and peer learning for therapists, through Auradeck."),
  component: LearningPage,
});
