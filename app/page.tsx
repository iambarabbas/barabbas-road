import type { Metadata } from "next";
import { ChristmasEveBanner } from "@/components/home/ChristmasEveBanner";
import { HeroBold }       from "@/components/home/HeroBold";
import { Pillars }        from "@/components/home/Pillars";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { EventsSection }  from "@/components/home/EventsSection";
import { BlogSection }    from "@/components/home/BlogSection";
import { VisitBand }      from "@/components/home/VisitBand";
import { TimesLocation }  from "@/components/home/TimesLocation";

export const metadata: Metadata = {
  title: { absolute: "Barabbas Road Church | Bible-Teaching Church in Miramar, San Diego" },
  description:
    "Barabbas Road Church is a Bible-teaching church in Miramar, San Diego. Join us Sundays at 10am at 7340 Miramar Rd, Suite 106 for verse-by-verse expository preaching, Life Groups, and gospel community.",
  alternates: { canonical: "https://barabbas.com/" },
  openGraph: {
    title: "Barabbas Road Church — Bible-Teaching Church in San Diego",
    description:
      "A Bible-teaching church in Miramar, San Diego. Verse-by-verse preaching every Sunday at 10am. 7340 Miramar Rd, Suite 106, San Diego, CA 92126.",
    url: "https://barabbas.com/",
    // Page-level openGraph replaces the layout's (shallow merge), so the image must be repeated here.
    images: [
      {
        url: "/assets/og-default.jpg",
        width: 1200,
        height: 800,
        alt: "Barabbas Road Church — San Diego",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <ChristmasEveBanner />
      <HeroBold />
      <Pillars />
      <WelcomeSection />
      <EventsSection />
      <BlogSection />
      <VisitBand />
      <TimesLocation />
    </>
  );
}
