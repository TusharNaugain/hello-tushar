import { createFileRoute } from "@tanstack/react-router";
import { CommunityPage } from "@/components/lovable/CommunityPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/house-of-therapists")({
  head: () => pageHead("House of Therapists", "A professional community for therapists built around referrals, peer learning and belonging — five rooms, one house."),
  component: CommunityPage,
});
