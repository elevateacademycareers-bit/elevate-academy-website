import { Eye, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Mission and Vision", site.mission, "/mission-and-vision");

export default function MissionAndVisionPage() {
  return (
    <>
      <PageHero title="Mission and Vision" />
      <div className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <section className="card p-6 md:p-8" aria-labelledby="mission-title">
            <Target className="h-6 w-6 text-gold" aria-hidden />
            <h2 id="mission-title" className="mt-4 text-2xl">Our Mission</h2>
            <p className="mt-3 text-mist">{site.mission}</p>
          </section>
          <section className="card p-6 md:p-8" aria-labelledby="vision-title">
            <div className="flex items-center justify-between">
              <Eye className="h-6 w-6 text-gold" aria-hidden />
              {site.vision.draft && <span className="placeholder-tag">Draft</span>}
            </div>
            <h2 id="vision-title" className="mt-4 text-2xl">Our Vision</h2>
            <p className="mt-3 text-mist">{site.vision.text}</p>
          </section>
        </div>
      </div>
    </>
  );
}
