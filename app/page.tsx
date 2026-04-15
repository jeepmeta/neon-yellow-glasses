// app/page.tsx
import HeroCombo from "@/components/sections/HeroCombo";
import { HotTakesHeader } from "@/components/ui/header-hottakes";
import HotTakesSection from "@/components/sections/HotTakesSection";
import { PicturesHeader } from "@/components/ui/header-pictures";
import ThreeDCarouselOne from "@/components/sections/ThreeDCarouselOne";
import ThreeDCarouselTwo from "@/components/sections/ThreeDCarouselTwo";
import { CrewHeader } from "@/components/ui/header-crew";
import CrewGrid from "@/components/sections/CrewGrid";

export default async function Home() {

  return (
    <div className="bg-transparent text-white min-h-screen flex flex-col">
      <HeroCombo />

      <section id="hot-takes">
        <HotTakesHeader />
        <HotTakesSection />
      </section>

      <section id="dd-events">
        <PicturesHeader />
        <ThreeDCarouselOne />
        <ThreeDCarouselTwo />
      </section>

      <section id="crew">
        <CrewHeader />
        <CrewGrid />
      </section>
    </div>
  );
}
