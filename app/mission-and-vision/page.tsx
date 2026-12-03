import { pillars } from "@/content/pillars";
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
          {pillars.map(({ icon: Icon, title, text, draft }) => (
            <section key={title} className="card p-6 md:p-8">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-gold" aria-hidden />
                {draft && <span className="placeholder-tag">Draft</span>}
              </div>
              <h2 className="mt-4 text-2xl">{title}</h2>
              <p className="mt-3 text-mist">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
