import { SiteImage } from "@/components/ui/SiteImage";
import { getMedia } from "@/lib/media";
import { AchievementRail } from "./AchievementRail";

/** Posters are read from /public/images/posters — drop approved files in to update. */
export function AchievementSlider() {
  const posters = getMedia("posters");
  if (!posters.length) return null;
  return (
    <section className="relative -mt-10 pb-8 md:-mt-16" aria-labelledby="achievements-title">
      <div className="container-x">
        <div className="mb-6 flex items-end justify-between px-2 md:px-3">
          <div>
            <p className="eyebrow">Milestones</p>
            <h2 id="achievements-title" className="mt-2 text-2xl md:text-3xl">Recognitions and Awards</h2>
          </div>
        </div>
        <AchievementRail compact>
          {posters.map((p, i) => (
            <figure key={p.src} className="card overflow-hidden">
              <div
                className="relative"
                style={{ aspectRatio: "1216 / 1293" }}
              >
                <SiteImage
                  src={p.src}
                  alt={p.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 32.2vw, (min-width: 768px) 40.6vw, 61.6vw"
                  loading={i < 2 ? "eager" : "lazy"}
                  className={p.height >= p.width ? "object-contain" : "object-cover"}
                />
              </div>
              {p.caption && <figcaption className="px-3 py-2.5 text-sm text-gold-light md:px-4 md:py-3">{p.caption}</figcaption>}
            </figure>
          ))}
        </AchievementRail>
      </div>
    </section>
  );
}
