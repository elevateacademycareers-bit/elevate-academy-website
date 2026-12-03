import { SiteImage } from "@/components/ui/SiteImage";
import { site } from "@/content/site";

const highlights = [
  { figure: "3,000", detail: "families helped to protect their financial future through insurance" },
  { figure: "$1M", detail: "in investments facilitated by our team" },
  { figure: "18", detail: "advisors helping families work toward their financial goals" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-28 pb-20" aria-labelledby="hero-title">
      {/* Replace /images/site/hero.webp with approved photography (skyline / team). Only this image is preloaded. */}
      <SiteImage
        src="/images/site/hero.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(201,164,92,0.18),transparent_70%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden />

      <div className="container-x">
        <div className="max-w-3xl">
          <h1 id="hero-title" className="text-[2.6rem] leading-[1.08] text-gold sm:text-6xl lg:text-7xl animate-lift">
            {site.name}
          </h1>
          <p className="mt-6 animate-rise text-lg sm:text-2xl">
            Build a Stronger Financial Future. <span className="gold-text italic">Together.</span>
          </p>
          <ul aria-label="Team highlights" className="mt-7 max-w-xl divide-y divide-gold/30 border-y border-gold/30">
            {highlights.map(({ figure, detail }) => (
              <li key={figure} className="hero-highlight grid grid-cols-[4.5rem_1fr] items-baseline gap-3 py-2.5 sm:grid-cols-[6rem_1fr] sm:gap-5">
                <strong className="gold-text hero-stat text-2xl font-semibold tabular-nums sm:text-4xl">{figure}</strong>{" "}
                <span className="text-sm font-medium text-cream sm:text-lg">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
