/**
 * Central site configuration.
 *
 * Every value marked `PLACEHOLDER` must be replaced with verified,
 * company-approved information before launch. Nothing here should be
 * invented: if a value is unknown, leave the placeholder in place.
 */

const name = "Elevate Academy";

export const site = {
  name,
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/+$/, ""),
  description:
    `${name} builds financial foundations for Canadian families and develops licensed financial professionals through the Experior Financial Group agency model.`,
  mission:
    "Building financial foundations for families to empower them today and leave a legacy for tomorrow.",
  vision: {
    text: "Over the next 10 years, we aim to grow Elevate Academy into a team of 1,000 licensed financial professionals through training, mentorship, and hands-on field experience.",
  },
  /** Override the public booking link with NEXT_PUBLIC_CALENDLY_URL if needed. */
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/elevate-academy-careers/30min",

  /** Affiliation as shown in the Team Elevate presentation. */
  affiliation: {
    name: "Experior Financial Group Inc.",
    role: "Managing General Agency (MGA)",
  },

  contact: {
    email: "elevate.academy.careers@gmail.com",
    phone: "+1 613-608-6267",
    phoneHref: "tel:+16136086267",
    emailHref: "mailto:elevate.academy.careers@gmail.com",
    address: "", // Leave empty if no public office address is approved
    hours: "PLACEHOLDER — Office hours",
  },

  /** Add only official, active profiles. Empty strings are hidden. */
  social: {
    facebook: "",
    instagram: "https://www.instagram.com/elevate.academy.careers/",
    linkedin: "",
    youtube: "",
  },

  /** Licensing / regulatory disclosure shown in the footer. Review with compliance. */
  regulatoryDisclosure:
    "Insurance products are offered through individually licensed life insurance agents contracted through Experior Financial Group Inc. Investment products, where offered, are provided only by individuals appropriately licensed or registered in their province of residence and through the applicable registered firm. Products and services are subject to provincial licensing requirements and may not be available in all provinces. PLACEHOLDER — compliance to confirm final wording, registrations and provinces of operation.",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Mission and Vision", href: "/mission-and-vision" },
  { label: "Services", href: "/solutions" },
  { label: "Business Opportunity", href: "/business-opportunity" },
  { label: "Our Team", href: "/advisers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;
