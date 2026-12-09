import { AchievementSlider } from "@/components/sections/AchievementSlider";
import { Hero } from "@/components/sections/Hero";
import { TeamGalleryRail } from "@/components/sections/TeamGalleryRail";
import { ButtonLink } from "@/components/ui/Button";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="pb-12 md:pb-16" aria-labelledby="career-intro-title">
        <div className="container-x">
          <div className="card p-6 sm:p-8 md:p-10">
            <h2 id="career-intro-title" className="text-2xl md:text-4xl">
              Are you looking for extra income or a new career?
            </h2>
            <p className="mt-4 max-w-3xl text-mist">
              Train to become a financial professional with Elevate Academy. Get technical training, licensing
              support, and hands-on field experience, part-time or full-time.
            </p>
            <ButtonLink href="/about" variant="ghost" className="mt-5">About Elevate Academy</ButtonLink>
          </div>
        </div>
      </section>
      <AchievementSlider />
      <TeamGalleryRail />
    </>
  );
}
