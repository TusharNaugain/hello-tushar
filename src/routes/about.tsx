import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/lovable/AboutPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Auradeck", "Auradeck is building technology-enabled infrastructure that supports therapists throughout their professional journeys."),
  component: AboutPage,
});
