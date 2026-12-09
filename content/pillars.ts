import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import { site } from "./site";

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
    text: "We put families first, act with integrity, and keep learning. We share what we know and support one another so every professional on our team can serve families with care.",
  },
  {
    icon: Compass,
    title: "Our Philosophy",
    text: "We develop financial professionals through training, mentorship, and hands-on field experience. We teach them to listen first and offer guidance shaped by each family's goals, so families can build a strong financial foundation today and plan for the next generation.",
  },
];
