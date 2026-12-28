import Image from "next/image";
import Link from "next/link";
import {
  archiveProjects,
  featuredProjects,
  leadProject,
  type ArchiveProject,
  type FeaturedProject,
  type ProjectLink,
} from "@/data/portfolio";
import { PixelArrow } from "@/components/PixelMark";
import ProjectDemo from "@/components/ProjectDemo";

function ProjectLinks({ title, links }: { title: string; links: ProjectLink[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      {links.map((link) => link.href.startsWith("/") ? (
        <Link
          key={link.href}
          href={link.href}
          className="pixel-btn pixel-pill-purple inline-flex h-10 items-center gap-2 px-5 text-sm font-medium transition-colors"
        >
          {link.label}
          <PixelArrow className="size-2.5 rotate-45" />
        </Link>
      ) : (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} — ${link.label}`}
          className="group/link inline-flex items-center gap-2 py-2 text-sm font-medium underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--purple)]"
        >
          {link.label}
          <PixelArrow className="size-2.5 motion-safe:transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      ))}
    </div>
  );
}

function ProjectInfo({ project, number }: { project: FeaturedProject; number: number }) {
  return (
    <div className="flex flex-1 flex-col items-start">
      <p className="editorial-kicker flex items-center gap-3">
        <span className="pixel-pill bg-[var(--ink)] px-2 py-1 tracking-normal text-[var(--paper)]">
          {String(number).padStart(2, "0")}
        </span>
        {project.kicker}
      </p>
      <h3 className="mt-4 text-4xl leading-none font-medium tracking-[-0.045em]">
        {project.id === leadProject.id ? (
          <Image
            src="/images/armgt.svg"
            alt={project.title}
            width={164}
            height={84}
            unoptimized
            className="h-auto w-32 [color-scheme:light_dark] xl:w-[148px]"
          />
        ) : project.title}
      </h3>
      <p className="mt-4 max-w-[59ch] text-base leading-relaxed">{project.story}</p>
      {project.detail && <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{project.detail}</p>}
      {project.proof && (
        <div className="mt-3 text-[15px] font-medium">
          {project.proof.map((line) => <p key={line}>{line}</p>)}
        </div>
      )}
      <p className="mt-auto flex items-center gap-2.5 pt-5 font-mono text-[11px] tracking-wider text-[var(--muted)]">
        <span aria-hidden="true" className="size-2 shrink-0" style={{ backgroundColor: project.accent }} />
        {project.tools.join(" · ")}
      </p>
      <div className="mt-3">
        <ProjectLinks {...project} />
      </div>
    </div>
  );
}

// Always visible; everything after these sits in the collapsed list
const visibleProjects = archiveProjects.slice(0, 3);
const olderProjects = archiveProjects.slice(3);

function ProjectRow({ item }: { item: ArchiveProject }) {
  return (
    <article className="grid gap-2 border-t border-[var(--line)] py-5 sm:grid-cols-[1fr_auto] sm:gap-8 lg:grid-cols-[1fr_2fr_auto]">
      <div>
        <h4 className="font-medium">{item.title}</h4>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
          {[item.year, ...item.tools].filter(Boolean).join(" · ")}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-[var(--muted)] sm:max-lg:col-start-1">{item.summary}</p>
      <div className="sm:max-lg:col-start-2 sm:max-lg:row-start-1 lg:min-w-44">
        <ProjectLinks {...item} />
      </div>
    </article>
  );
}

export default function WorkShowcase() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-10">
      <header className="reveal-on-scroll flex flex-wrap items-baseline justify-between gap-5 border-t border-[var(--line-strong)] py-8 sm:py-10">
        <h2 id="work-heading" className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
          Selected work<span className="text-[var(--purple)]">.</span>
        </h2>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-5 font-mono text-xs sm:gap-x-8">
          {[leadProject, ...featuredProjects].map((project) => (
            <a key={project.id} href={`#${project.id}`} className="inline-flex items-center gap-2 py-2 hover:text-[var(--purple)]">
              {project.title}
              <span style={{ color: project.accent }}><PixelArrow className="size-2.5 rotate-[135deg]" /></span>
            </a>
          ))}
          <a href="#background" className="inline-flex items-center gap-2 py-2 text-[var(--muted)] hover:text-[var(--purple)]">
            Experience & education
            <PixelArrow className="size-2.5 rotate-[135deg]" />
          </a>
        </nav>
      </header>

      <article id={leadProject.id} className="reveal-children grid scroll-mt-8 items-center gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-10 xl:gap-14">
        <ProjectDemo src={leadProject.video} poster={leadProject.poster} preview={leadProject.preview} />
        <ProjectInfo project={leadProject} number={1} />
      </article>

      <div className="my-10 grid gap-10 border-t border-[var(--line)] pt-10 md:grid-cols-2 sm:my-14 sm:pt-14">
        {featuredProjects.map((project, index) => (
          <article key={project.id} id={project.id} className="reveal-children flex scroll-mt-8 flex-col gap-6">
            <a
              href={project.links[0].href}
              aria-label={[project.title, project.links[0].label, project.imageNote].filter(Boolean).join(", ")}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid aspect-[8/5] place-items-center overflow-hidden bg-[#101018]"
              style={{
                backgroundImage: `radial-gradient(#ffffff20 1px, transparent 1px), radial-gradient(ellipse at 50% 100%, ${project.accent}99, transparent 85%)`,
                backgroundSize: "16px 16px, cover",
              }}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1280px) 530px, (min-width: 768px) 42vw, 84vw"
                quality={85}
                className={`object-contain p-[5%] drop-shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${project.imageNote ? "max-sm:pb-9" : ""}`}
              />
              {project.imageNote && (
                <span className="absolute bottom-2 left-3 font-mono text-[11px] text-white/85">{project.imageNote}</span>
              )}
            </a>
            <ProjectInfo project={project} number={index + 2} />
          </article>
        ))}
      </div>

      <div className="reveal-on-scroll">
        <h3 className="editorial-kicker mb-5">More projects</h3>
        {visibleProjects.map((item) => (
          <ProjectRow key={item.title} item={item} />
        ))}
      </div>
      <details className="group/archive border-y border-[var(--line-strong)]">
        <summary className="flex cursor-pointer list-none items-center gap-3 py-6 hover:text-[var(--purple)] [&::-webkit-details-marker]:hidden">
          <h3 className="text-2xl font-medium tracking-tight">Earlier projects</h3>
          <span className="font-mono text-xs text-[var(--muted)]">({olderProjects.length})</span>
          <span aria-hidden="true" className="relative ml-auto h-0.5 w-4 bg-current after:absolute after:inset-0 after:rotate-90 after:bg-current motion-safe:after:transition-transform group-open/archive:after:rotate-0" />
        </summary>
        {olderProjects.map((item) => (
          <ProjectRow key={item.title} item={item} />
        ))}
      </details>
    </section>
  );
}
