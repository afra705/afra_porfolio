import type { ComponentType } from "react";

import { Facebook, Github, Linkedin, Twitter } from "./social-icons";
import { profile } from "@/data/profile";
import type { SocialPlatform } from "@/types/content";

type SocialIcon = ComponentType<{ size?: number }>;

const map: ReadonlyArray<[SocialPlatform, string, SocialIcon]> = [
  ["github", "GitHub", Github],
  ["linkedin", "LinkedIn", Linkedin],
  ["facebook", "Facebook", Facebook],
  ["twitter", "X (Twitter)", Twitter],
];

type SocialLinksProps = {
  className?: string;
};

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {map
        .filter(([key]) => Boolean(profile.socials[key]))
        .map(([key, label, Icon]) => (
          <li key={key}>
            <a
              href={profile.socials[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile`}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
            >
              <Icon size={17} />
            </a>
          </li>
        ))}
    </ul>
  );
}
