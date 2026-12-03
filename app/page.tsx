import { AchievementSlider } from "@/components/sections/AchievementSlider";
import { Hero } from "@/components/sections/Hero";
import { TeamGalleryRail } from "@/components/sections/TeamGalleryRail";

export default function Home() {
  return (
    <>
      <Hero />
      <AchievementSlider />
      <TeamGalleryRail />
    </>
  );
}
