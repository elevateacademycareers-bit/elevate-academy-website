/**
 * Advisers and testimonials.
 *
 * NEVER invent names, titles, credentials, licences or reviews.
 * The entries below are clearly labelled placeholders. Replace each with
 * verified, approved details (and written consent for testimonials) and set
 * `placeholder: false`.
 *
 * TITLE NOTE: "Financial Advisor" and "Financial Planner" are protected
 * titles in some provinces (e.g. Ontario, Saskatchewan). Use only titles
 * the individual is credentialed to use.
 */

export type Adviser = {
  slug: string;
  name: string;
  title: string;
  credentials: string[];
  licensedIn: string[];
  expertise: string[];
  shortBio: string;
  bio: string[];
  photo?: string; // e.g. "/images/advisers/jane-doe.webp"
  photoPosition?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  placeholder?: boolean;
};

const placeholderAdviser = (n: number): Adviser => ({
  slug: `adviser-${n}`,
  name: `Adviser Name ${n}`,
  title: "Verified professional title",
  credentials: ["Approved credential / licence"],
  licensedIn: ["Province(s) of licence"],
  expertise: ["Area of expertise"],
  shortBio:
    "Short approved biography. Replace this placeholder with the adviser's verified background and areas of focus.",
  bio: [
    "Full approved biography goes here. Include only verified information such as years in the industry, approved designations and the communities served.",
    "Add a second paragraph about the adviser's approach to client relationships, if desired.",
  ],
  placeholder: true,
});

export const advisers: Adviser[] = [
  {
    slug: "vinu-sunny",
    name: "Vinu Sunny",
    title: "Executive Director",
    credentials: [],
    licensedIn: [],
    expertise: [],
    shortBio: "Executive Director at Elevate Academy.",
    bio: [],
    photo: "/images/advisers/vinu-sunny.jpeg",
  },
  {
    slug: "aarathy-vijayan",
    name: "Aarathy Vijayan",
    title: "Senior Manager",
    credentials: [],
    licensedIn: [],
    expertise: [],
    shortBio: "Senior Manager at Elevate Academy.",
    bio: [],
    photo: "/images/advisers/aarathy-vijayan.jpeg",
  },
  {
    slug: "amal-gopi",
    name: "Amal Gopi",
    title: "Senior Financial Associate",
    credentials: [],
    licensedIn: [],
    expertise: [],
    shortBio: "Senior Financial Associate at Elevate Academy.",
    bio: [],
    photo: "/images/advisers/amal-gopi.jpeg",
  },
  {
    slug: "jthin-jose",
    name: "Jthin Jose",
    title: "Senior Financial Associate",
    credentials: [],
    licensedIn: [],
    expertise: [],
    shortBio: "Senior Financial Associate at Elevate Academy.",
    bio: [],
    photo: "/images/advisers/jthin-jose.jpeg",
  },
  {
    slug: "albin-joy",
    name: "Albin Joy",
    title: "Financial Associate",
    credentials: [],
    licensedIn: [],
    expertise: [],
    shortBio: "Financial Associate at Elevate Academy.",
    bio: [],
    photo: "/images/advisers/albin-joy.jpeg",
    photoPosition: "center 26%",
  },
  ...[1, 2, 3, 4, 5, 6].map(placeholderAdviser),
];

export type Testimonial = {
  name: string;
  context?: string;
  quote: string;
  photo?: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Approved display name",
    context: "Context or date (optional)",
    quote:
      "Placeholder testimonial. Publish only authentic client statements, used with written permission and reviewed by compliance.",
    placeholder: true,
  },
  {
    name: "Approved display name",
    context: "Context or date (optional)",
    quote:
      "Placeholder testimonial. Do not edit a client's words in a way that changes their meaning, and do not imply individual experiences are typical.",
    placeholder: true,
  },
  {
    name: "Approved display name",
    context: "Context or date (optional)",
    quote:
      "Placeholder testimonial. Replace with a real, consented quote and set placeholder to false.",
    placeholder: true,
  },
];
