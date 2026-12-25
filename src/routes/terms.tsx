import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { LEGAL } from "@/content/legal-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms and Conditions", "The terms governing use of the Auradeck website and service."),
  component: () => <LegalPage doc={LEGAL.terms} />,
});
