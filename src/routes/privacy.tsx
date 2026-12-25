import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { LEGAL } from "@/content/legal-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "How Auradeck collects, uses and protects personal data."),
  component: () => <LegalPage doc={LEGAL.privacy} />,
});
