import { createFileRoute } from "@tanstack/react-router";
import { PracticePage } from "@/components/lovable/PracticePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/practice-management")({
  head: () => pageHead("Practice Management", "A digital workspace for therapists: clients, scheduling, calendar, private notes, intake forms, invoicing and WhatsApp reminders."),
  component: PracticePage,
});
