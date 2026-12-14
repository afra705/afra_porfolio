import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/social-icons";

import ProjectImage from "@/components/ProjectImage";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import { isExternal } from "@/utils/scroll";
import type { Project } from "@/types/content";

const PLACEHOLDER = "Details coming soon. Add them in src/data/projects.ts.";

type BlockProps = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
};

function Block({ eyebrow, title, children }: BlockProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display mt-3 text-xl text-cream">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  if (!items.length) {
    return <p className="text-sm text-zinc-600">{PLACEHOLDER}</p>;
  }

  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Text({ value }: { value: string }) {
  return value ? <p>{value}</p> : <p className="text-sm text-zinc-600">{PLACEHOLDER}</p>;
}

export default function ProjectDetailsView({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length] ?? project;
  const next = projects[(index + 1) % projects.length] ?? project;
  const external = "noopener noreferrer";

  return (
    <article className="container-x pt-32 pb-24 sm:pt-40">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 transition hover:text-accent"
      >
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <div className="mt-10 grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="eyebrow">{project.type}</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,7vw,6rem)] leading-[0.9] text-cream">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {isExternal(project.liveUrl) && (
              <a href={project.liveUrl} target="_blank" rel={external} className="btn btn-primary">
                <ExternalLink size={16} /> Live demo
              </a>
            )}
            {isExternal(project.githubUrl) && (
              <a href={project.githubUrl} target="_blank" rel={external} className="btn btn-ghost">
                <Github size={16} /> GitHub repo
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">Project</p>
            <p className="mt-1 font-mono text-sm text-cream">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">Category</p>
            <p className="mt-1 text-sm text-cream">{project.category.join(" · ")}</p>
          </div>
        </div>
      </div>

      <Reveal className="mt-10">
        <ProjectImage
          src={project.image}
          alt={`${project.name} screenshot`}
          name={project.name}
          className="w-full rounded-[2rem] border border-white/10 object-cover"
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <Reveal>
            <Block eyebrow="01" title="Overview">
              <Text value={project.overview} />
            </Block>
          </Reveal>
          <Reveal delay={0.04}>
            <Block eyebrow="02" title="Problem and goals">
              <Text value={project.problem} />
            </Block>
          </Reveal>
          <Reveal delay={0.08}>
            <Block eyebrow="03" title="Key features">
              <List items={project.features} />
            </Block>
          </Reveal>
          <Reveal delay={0.12}>
            <Block eyebrow="04" title="Challenges faced">
              <List items={project.challenges} />
            </Block>
          </Reveal>
          <Reveal delay={0.16}>
            <Block eyebrow="05" title="How they were solved">
              <List items={project.solutions} />
            </Block>
          </Reveal>
          <Reveal delay={0.2}>
            <Block eyebrow="06" title="Lessons learned">
              <List items={project.lessons} />
            </Block>
          </Reveal>
          <Reveal delay={0.24}>
            <Block eyebrow="07" title="Potential improvements">
              <List items={project.improvements} />
            </Block>
          </Reveal>
          <Reveal delay={0.28}>
            <Block eyebrow="08" title="Future plans">
              <List items={project.futurePlans} />
            </Block>
          </Reveal>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <p className="eyebrow">Tech stack</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology, technologyIndex) => (
                <li
                  key={`${technology}-${technologyIndex}`}
                  className="rounded-full border border-white/10 bg-ink/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-400"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <p className="eyebrow">My role</p>
            <div className="mt-3 text-sm leading-relaxed text-zinc-400">
              <Text value={project.role} />
            </div>
          </div>

          <Link
            href="/projects"
            className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent/30 hover:bg-white/[0.05]"
          >
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                Keep browsing
              </span>
              <span className="mt-1 block text-sm font-semibold text-cream">All projects</span>
            </span>
            <ArrowUpRight
              size={18}
              className="text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </Link>
        </aside>
      </div>

      <nav aria-label="Project navigation" className="mt-14 grid gap-4 sm:grid-cols-2">
        <Link
          href={`/projects/${previous.id}`}
          className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent/30 hover:bg-white/[0.05]"
        >
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
            <ArrowLeft size={12} /> Previous
          </span>
          <span className="display mt-2 block text-xl text-cream transition group-hover:text-accent">
            {previous.name}
          </span>
        </Link>
        <Link
          href={`/projects/${next.id}`}
          className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-right transition hover:border-accent/30 hover:bg-white/[0.05]"
        >
          <span className="flex items-center justify-end gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
            Next <ArrowRight size={12} />
          </span>
          <span className="display mt-2 block text-xl text-cream transition group-hover:text-accent">
            {next.name}
          </span>
        </Link>
      </nav>
    </article>
  );
}
