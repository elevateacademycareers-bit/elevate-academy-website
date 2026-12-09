import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SiteImage } from "@/components/ui/SiteImage";

export const metadata = pageMeta(
  "About Us",
  `Discover why Vinu Sunny founded ${site.name} and how the team trains new financial professionals.`,
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />
      <section className="section" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="story-title" className="text-3xl md:text-4xl">The Story Behind Elevate Academy</h2>
            <div className="mt-6 space-y-4 text-lg text-mist">
              <p>
                In 2022, Vinu Sunny founded Elevate Academy to bring people together as a team under {site.affiliation.name}.
                He wanted people entering financial services to have a place to learn and a team to support them as they got started.
              </p>
              <p>
                Today, Elevate Academy is a training hub for aspiring financial professionals. We offer technical training,
                support as you prepare for your licence, and hands-on field training. You can train part-time or full-time.
              </p>
              <p>
                Our team now has 18 licensed agents who are building their financial services practices and earning additional income.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <SiteImage
              src="/images/site/team-workshop.webp"
              alt="Illustration of five colleagues gathered around a table during a training workshop"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
