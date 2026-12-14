import type { LucideIcon } from "lucide-react";

export type SocialPlatform = "github" | "linkedin" | "facebook" | "twitter";

export type SocialLinksData = Record<SocialPlatform, string>;

export interface Profile {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  intro: string;
  email: string;
  phone: string;
  whatsapp: string;
  profileImage: string;
  resumeUrl: string;
  resumeAvailable: boolean;
  socials: SocialLinksData;
  about: string[];
  hobbies: string[];
}

export interface Project {
  id: string;
  aliases: string[];
  name: string;
  type: string;
  description: string;
  image: string;
  technologies: string[];
  category: string[];
  featured: boolean;
  overview: string;
  problem: string;
  features: string[];
  role: string;
  challenges: string[];
  solutions: string[];
  lessons: string[];
  improvements: string[];
  futurePlans: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Poster {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  width: number;
  height: number;
  tags: string[];
}

export type SkillStatus = "established" | "learning";

export interface SkillItem {
  name: string;
  status: SkillStatus;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export type ServiceIconName = "code" | "trend";

export interface Service {
  id: string;
  icon: ServiceIconName;
  title: string;
  formValue: string;
  cta: string;
  description: string;
  highlights: string[];
}

export interface ServicesIntro {
  title: string;
  text: string;
  footnote: string;
}

export interface Job {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
}

export interface ExperienceItem {
  kicker: string;
  meta: string;
  title: string;
  description: string;
  bullets: string[];
  technologies: string[];
  icon: LucideIcon;
}
