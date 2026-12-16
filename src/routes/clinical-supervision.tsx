import { createFileRoute } from "@tanstack/react-router";
import { LearningPage } from "@/components/lovable/LearningPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clinical-supervision")({
  head: () => pageHead("Clinical Supervision", "Individual and group clinical supervision opportunities for therapists, where available, through Auradeck."),
  component: LearningPage,
});
