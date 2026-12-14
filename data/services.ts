import type { ServicesIntro, Service } from "@/types/content";

export const servicesIntro: ServicesIntro = {
  title: "Services That Help Your Business Grow",
  text: "From building modern websites to improving your digital presence, I help transform ideas into effective digital experiences.",
  footnote: "Have a different project in mind? Let's talk.",
};

export const services: Service[] = [
  {
    id: "web",
    icon: "code",
    title: "Web Development",
    formValue: "Web Development",
    cta: "Discuss Your Project",
    description:
      "I build modern, responsive, and user-friendly websites designed to provide smooth experiences across desktop, tablet, and mobile devices.",
    highlights: [
      "Responsive Website Development",
      "React.js Applications",
      "Modern UI Implementation",
      "Landing Page Development",
      "Next.js Websites",
      "REST API Integration",
      "Website Performance Optimization",
      "Website Maintenance",
    ],
  },
  {
    id: "marketing",
    icon: "trend",
    title: "Digital Marketing",
    formValue: "Digital Marketing",
    cta: "Grow Your Business",
    description:
      "I help businesses grow their online presence through creative Canva designs, engaging CapCut video editing, social media management, post boosting, and social media optimization.",
    highlights: [
      "Canva Poster and Graphic Design",
      "CapCut Video Editing",
      "Social Media Management",
      "Social Media Content Creation",
      "Facebook and Instagram Post Boosting",
      "Social Media Optimization (SMO)",
      "Facebook Page Management",
      "Content Planning and Posting",
    ],
  },
];
