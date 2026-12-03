import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { AdviserSection } from "@/components/sections/AdviserSection";
import { AppointmentSection } from "@/components/sections/AppointmentSection";

export const metadata = pageMeta("Our Team", `Meet the people behind ${site.name}.`, "/advisers");

export default function AdvisersPage() {
  return (
    <>
      <PageHero eyebrow="Our Team" title={`Meet the People Behind ${site.name}.`} />
      <AdviserSection grid />
      <AppointmentSection />
    </>
  );
}
