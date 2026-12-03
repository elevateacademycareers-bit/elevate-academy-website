import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import { site } from "./site";

// Mission and Philosophy come from the presentation. Vision and Values are DRAFT wording — confirm with leadership.
export const pillars: { icon: typeof Target; title: string; text: string; draft?: boolean }[] = [
  { icon: Target, title: "Our Mission", text: site.mission },
  {
    icon: Eye,
    title: "Our Vision",
    ...site.vision,
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    text: "Integrity, education, long-term relationships and putting each family's needs ahead of any single product.",
    draft: true,
  },
  {
    icon: Compass,
    title: "Our Philosophy",
    text: "Personalized guidance — not just products — with annual reviews and support through every stage of life.",
  },
];
