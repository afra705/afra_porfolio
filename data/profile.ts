import type { Profile } from "@/types/content";

// Central place for personal details. Empty values are hidden automatically.
export const profile: Profile = {
  name: "Afra Anjum",
  initials: "AA",
  role: "Frontend Developer / Digital Marketer",
  tagline: "I build modern, responsive and user-friendly digital experiences.",
  intro:
    "I'm a web developer who enjoys turning ideas into clean, fast interfaces, and I'm also interested in digital marketing and helping businesses grow online.",
  email: "afraanjum896@gmail.com",
  phone: "", // e.g. "+8801XXXXXXXXX"  (hidden while empty)
  whatsapp: "01854714705", // digits only, e.g. "8801XXXXXXXXX" (hidden while empty)
  profileImage: "/images/afra.jpeg", // drop your photo here; falls back to initials
  resumeUrl: "/afra-resume.pdf",
  resumeAvailable: true, // set to true after adding public/resume.pdf
  socials: {
    github: "https://github.com/afra705/afra705",
    linkedin: "https://www.linkedin.com/in/afra-anjum-dev",
    facebook: "https://www.facebook.com/afra705",
    twitter: "",
  },
  // --- About (edit freely) ---
  about: [
    "I'm Afra Anjum, a web developer with a focus on building responsive, interactive websites with React and Next.js.",
    "I enjoy learning by building: each project I create is a chance to practise writing clean, reusable and maintainable code, and to get better at solving problems step by step.",
    "Alongside development, I'm interested in digital marketing, including SEO and content, and how a well-built website supports online business growth.",
  ],
  hobbies: [
    "Exploring New Technologies",
    "Digital Marketing",
    "Listening to Music",
    "Problem Solving",
    "Reading",
    "Travelling",
  ], // e.g. ["Reading", "Travelling"]; a placeholder shows while empty
};
