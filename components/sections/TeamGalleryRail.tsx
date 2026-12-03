import { SiteImage } from "@/components/ui/SiteImage";
import { AchievementRail } from "./AchievementRail";

const photos = [
  { file: "team-meetup", caption: "Team meetups", alt: "Colleagues chatting around a table in a Toronto office" },
  { file: "networking-event", caption: "Networking events", alt: "Attendees talking over coffee at a conference venue" },
  { file: "team-get-together", caption: "Team get-togethers", alt: "Colleagues sharing appetizers on a rooftop patio" },
  { file: "office-training", caption: "Office training", alt: "Colleagues attending a training workshop in a meeting room" },
];

export function TeamGalleryRail() {
  return (
    <section className="section border-t border-line" aria-labelledby="team-gallery-title">
      <div className="container-x">
        <div className="mb-6 px-2 md:px-3">
          <h2 id="team-gallery-title" className="text-2xl md:text-3xl">Team Gallery</h2>
          <p className="mt-2 text-sm text-mist">AI-generated sample photos</p>
        </div>
        <AchievementRail label="Team gallery photos">
          {photos.map(({ file, caption, alt }) => (
            <figure key={file} className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <SiteImage
                  src={`/images/team-gallery/${file}.webp`}
                  alt={alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 46vw, (min-width: 768px) 58vw, 88vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm text-gold-light">{caption}</figcaption>
            </figure>
          ))}
        </AchievementRail>
      </div>
    </section>
  );
}
