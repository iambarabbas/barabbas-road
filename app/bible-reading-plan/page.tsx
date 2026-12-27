import type { Metadata } from "next";
import { ReadingPlan } from "@/components/reading-plan/ReadingPlan";

export const metadata: Metadata = {
  title: "Bible Reading Plans",
  description:
    "Three free one-year Bible reading plans from Barabbas Road Church: the whole Bible, the Old Testament, or the New Testament. Check off each day and print your plan.",
  alternates: { canonical: "https://barabbas.com/bible-reading-plan/" },
};

export default function BibleReadingPlanPage() {
  return <ReadingPlan />;
}
