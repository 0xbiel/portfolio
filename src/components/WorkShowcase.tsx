import Image from "next/image";
import {
  archiveProjects,
  featuredProjects,
  leadProject,
  upcomingWork,
  type PillTone,
} from "@/data/portfolio";
import { PixelArrow } from "@/components/PixelMark";

function pillClass(tone: PillTone = "ink") {
  if (tone === "purple") return "pixel-pill pixel-pill-purple";
  if (tone === "green") return "pixel-pill pixel-pill-green";
  return "pixel-pill pixel-pill-ink";
}

function KerbformWordmark({ className = "h-[20px] w-auto" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1158 138"
      fill="currentColor"
      aria-label="Kerbform"
      role="img"
      className={className}
    >
      <g transform="translate(0 7)">
        <path d="M88 0H230L154 125H125L148.5 76.5 0 130Z" />
      </g>
      <g transform="translate(266 0)">
        <path d="M0.74,131.41C0.33,131.00 -0.00,102.84 -0.00,68.83L0.00,7.00 13.00,7.00L26.00,7.00 26.00,32.50C26.00,46.52 26.27,58.00 26.60,58.00C27.38,58.00 42.58,45.68 68.23,24.26L88.96,6.96 107.49,7.23L126.02,7.50 109.28,21.00C89.98,36.57 63.63,57.44 60.60,59.57C58.61,60.96 59.97,62.46 93.26,95.76C112.37,114.87 128.00,130.85 128.00,131.26C128.00,131.66 120.26,132.00 110.81,132.00L93.62,132.00 66.01,103.79L38.39,75.58 32.20,80.35L26.00,85.12 26.00,108.35L26.00,131.59 13.74,131.87C6.99,132.02 1.14,131.81 0.74,131.41Z M152.40,130.92C144.95,129.66 138.67,126.66 133.46,121.86C123.44,112.62 121.65,106.00 122.16,80.00C122.50,62.48 122.66,61.20 125.16,55.84C129.60,46.35 137.93,39.80 149.21,36.94C155.09,35.45 190.72,34.78 200.34,35.99C211.05,37.33 218.91,41.02 224.84,47.52C232.52,55.92 233.97,63.21 233.12,89.25L233.00,93.00 190.50,93.00L148.00,93.00 148.00,96.10C148.00,100.62 150.57,105.31 154.27,107.54C157.29,109.37 159.83,109.52 193.28,109.80L229.07,110.09 228.78,120.80L228.50,131.50 193.00,131.64C173.47,131.72 155.21,131.39 152.40,130.92Z M207.74,69.39C207.10,63.71 204.39,59.88 199.91,58.31C197.74,57.55 189.76,57.11 178.00,57.11C166.27,57.11 158.23,57.55 156.03,58.31C151.55,59.85 148.00,65.09 148.00,70.15L148.00,74.00 178.13,74.00L208.26,74.00 207.74,69.39Z" />
      </g>
      <g transform="translate(513 0)">
        <path d="M0.20,95.78C0.49,60.35 0.55,59.38 2.80,54.50C7.04,45.29 14.74,39.47 25.80,37.12C28.71,36.51 38.95,36.00 48.55,36.00L66.00,36.00 66.00,47.50L66.00,58.99 50.75,58.75C37.77,58.54 35.02,58.76 32.28,60.26C26.60,63.37 26.54,63.71 26.00,99.00L25.50,131.50 12.70,131.78L-0.09,132.06 0.20,95.78Z" />
      </g>
      <g transform="translate(590 0)">
        <path d="M0.00,67.03L0.00,2.00 13.00,2.00L26.00,2.00 26.00,24.08L26.00,46.16 30.03,42.70C35.62,37.92 42.26,36.19 58.00,35.43C84.04,34.17 97.76,37.58 106.94,47.62C114.19,55.56 115.24,59.38 115.76,79.89C116.37,103.80 114.65,111.64 106.83,120.54C102.72,125.22 93.91,129.61 85.76,131.03C81.91,131.70 71.58,132.02 60.38,131.82C43.21,131.51 41.04,131.27 36.37,129.17C33.54,127.90 29.94,125.50 28.37,123.85L25.50,120.85 25.00,126.17L24.50,131.50 12.25,131.78L0.00,132.06 0.00,67.03Z M83.18,107.21C89.07,103.55 90.22,99.15 89.83,81.73C89.46,65.25 88.67,63.14 81.60,59.63C78.25,57.96 75.48,57.76 56.91,57.85C26.27,58.00 26.64,57.71 26.19,82.53C25.69,109.79 25.97,110.02 59.00,109.70C78.44,109.51 79.69,109.38 83.18,107.21Z" />
      </g>
      <g transform="translate(720 0)">
        <path d="M-0.00,78.23C-0.00,16.90 -0.01,16.95 7.32,9.64C14.03,2.94 18.42,2.00 43.11,2.00L64.00,2.00 64.00,12.50L64.00,23.00 48.97,23.00C32.27,23.00 27.43,24.12 26.60,28.18C26.34,29.46 25.86,31.74 25.54,33.25L24.96,36.00 41.87,36.00C61.58,36.00 60.05,34.87 59.52,49.00L59.20,57.50 42.60,57.77L26.00,58.05 25.89,62.77C25.83,65.37 25.80,81.74 25.82,99.15C25.85,129.02 25.75,130.83 24.02,131.29C23.01,131.55 17.19,131.84 11.09,131.93L0.00,132.09 -0.00,78.23Z" />
      </g>
      <g transform="translate(786 0)">
        <path d="M29.00,130.59C25.98,129.91 21.82,128.63 19.77,127.74C13.78,125.14 6.58,117.67 3.38,110.73L0.50,104.50 0.50,83.48L0.50,62.46 3.79,55.77C8.58,46.04 15.34,40.75 27.46,37.25C33.68,35.46 70.43,34.57 82.40,35.93C98.36,37.75 109.07,44.33 114.70,55.80L117.50,61.50 117.50,83.50C117.50,105.11 117.45,105.60 114.90,111.05C113.47,114.10 110.84,118.25 109.06,120.28C105.20,124.67 95.57,129.60 88.11,130.99C80.42,132.43 35.82,132.13 29.00,130.59Z M84.02,107.75C90.80,104.31 92.20,100.99 92.78,87.04C93.36,72.82 92.11,66.52 87.84,62.14C86.18,60.45 83.17,58.71 81.16,58.28C79.15,57.85 68.72,57.50 58.00,57.50C34.94,57.50 32.11,58.31 28.25,65.96C26.25,69.92 26.00,71.92 26.00,83.74C26.00,98.02 26.91,101.98 31.11,105.89C34.80,109.33 38.25,109.81 59.54,109.91C78.43,109.99 79.83,109.87 84.02,107.75Z" />
      </g>
      <g transform="translate(918 0)">
        <path d="M0.19,95.78L0.50,59.50 3.31,53.78C6.68,46.91 12.36,41.80 19.92,38.82C25.01,36.81 27.32,36.61 45.99,36.56L66.47,36.50 66.27,47.36L66.07,58.23 54.28,58.08C38.90,57.89 33.61,58.92 29.62,62.91L26.50,66.04 26.00,98.77L25.50,131.50 12.69,131.78L-0.11,132.06 0.19,95.78Z" />
      </g>
      <g transform="translate(995 0)">
        <path d="M0.00,84.03L0.00,36.00 12.50,36.00L25.00,36.00 25.00,41.62L25.00,47.23 28.87,43.74C35.43,37.81 42.62,35.67 56.00,35.67C69.88,35.67 76.70,37.83 83.58,44.42L87.97,48.63 91.10,45.40C98.29,37.98 115.73,33.67 130.31,35.72C143.76,37.61 153.14,43.71 158.19,53.86C160.46,58.42 160.51,59.17 160.81,95.28L161.11,132.06 148.31,131.78L135.50,131.50 135.00,98.95C134.45,62.94 134.45,62.94 127.74,59.27C122.79,56.56 104.82,56.73 100.00,59.53C93.21,63.48 93.00,64.69 93.00,100.25L93.00,132.00 80.55,132.00L68.10,132.00 67.80,99.20C67.53,69.90 67.31,66.12 65.74,63.72C63.17,59.81 58.69,57.90 50.63,57.29C40.75,56.54 33.06,58.29 29.40,62.10L26.50,65.13 26.00,98.31L25.50,131.50 12.75,131.78L0.00,132.06 0.00,84.03Z" />
      </g>
    </svg>
  );
}

function KerbformPreview() {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-[20px] sm:p-[30px] overflow-hidden"
      style={{
        backgroundColor: "#0a0a0c",
        backgroundImage:
          "radial-gradient(circle at 75% 65%, rgba(142, 78, 198, 0.16), transparent 58%), radial-gradient(rgba(255, 255, 255, 0.085) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 16px 16px",
      }}
    >
      {/* Foreground logo + UI lift cleanly without scaling bigger */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between gap-4 pb-[20px]">
          <KerbformWordmark className="h-[18px] sm:h-[22px] w-auto text-white/90 group-hover:text-white transition-colors duration-300 shrink-0" />
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.12em] uppercase text-white/50 group-hover:text-white/80 transition-colors duration-300 shrink-0">
            Force feedback for macOS
          </span>
        </div>

        <div className="w-full rounded-[10px] border border-white/15 bg-[#161618] shadow-2xl transition-all duration-300 ease-out will-change-transform group-hover:-translate-y-1.5 group-hover:border-white/30 group-hover:shadow-[0_28px_60px_rgba(0,0,0,0.85)] overflow-hidden">
          <Image
            src={leadProject.image || "/images/kerbform-app.png"}
            alt={leadProject.imageAlt || leadProject.title}
            width={1280}
            height={828}
            unoptimized
            priority
            className="w-full h-auto block"
          />
        </div>
      </div>
    </div>
  );
}

function GradeDistributionPreview() {
  const bars = [14, 22, 36, 52, 74, 96, 84, 62, 46, 30, 18];

  return (
    <div className="relative w-full h-full bg-[var(--surface)] flex flex-col justify-between p-[20px] overflow-hidden">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--muted)]">
        <span>COHORT DISTRIBUTION</span>
        <span className="text-[var(--green)]">AES-GCM · ENCRYPTED</span>
      </div>

      <div className="flex items-end gap-[10px] h-[140px] pt-[20px]">
        {bars.map((height, idx) => {
          const isHighlight = idx === 5 || idx === 6;
          const isGreen = idx === 8;
          return (
            <div
              key={idx}
              className="flex-1 transition-transform duration-300 group-hover:scale-y-105 origin-bottom"
              style={{
                height: `${height}%`,
                backgroundColor: isHighlight
                  ? "var(--purple)"
                  : isGreen
                    ? "var(--green)"
                    : "var(--line-strong)",
              }}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--muted)] pt-[10px] border-t border-[var(--line)]">
        <span>0.0</span>
        <span className="text-[var(--ink)] font-medium">μ 6.84 · n=142</span>
        <span>10.0</span>
      </div>
    </div>
  );
}

export default function WorkShowcase() {
  return (
    <section id="work" className="scroll-mt-10">
      {/* Section Header */}
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pt-[60px] sm:pt-[90px] pb-[30px] sm:pb-[40px] flex flex-col sm:flex-row sm:items-end justify-between gap-[20px]">
        <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.02]">
          What I&apos;ve built, and why.
        </h2>
        <p className="text-sm text-[var(--muted)] max-w-[300px]">
          Projects built out of curiosity or to fix a problem I ran into.
        </p>
      </div>

      {/* Lead Spotlight: Kerbform (12 cols = 1200px: 700px visual + 500px copy) */}
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pb-[40px] sm:pb-[50px]">
        <article className="group bg-[var(--paper)] border border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-colors hover:border-[var(--purple)]">
          <a
            href={leadProject.links[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-7 block"
          >
            <KerbformPreview />
          </a>

          <div className="lg:col-span-5 p-[20px] sm:p-[30px] lg:p-[40px] flex flex-col justify-between gap-[20px] border-t lg:border-t-0 lg:border-l border-[var(--line)]">
            <div className="space-y-[15px]">
              <p className="editorial-kicker">{leadProject.kicker}</p>

              <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.05]">
                {leadProject.title}
              </h3>

              <p className="text-[16px] leading-[1.58] text-[var(--ink)]">
                {leadProject.story}
              </p>

              {leadProject.detail && (
                <p className="text-sm leading-[1.6] text-[var(--muted)]">
                  {leadProject.detail}
                </p>
              )}
            </div>

            <div className="space-y-[20px] pt-[10px]">
              <div className="flex flex-wrap gap-[10px]">
                {leadProject.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`${pillClass(tag.tone)} h-[20px] px-[10px] font-mono text-[10px] tracking-[0.08em] font-medium inline-flex items-center`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-[10px] pt-[20px] border-t border-[var(--line)]">
                <a
                  href={leadProject.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn pixel-pill-purple h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 hover:brightness-110 transition"
                >
                  {leadProject.links[0].label}
                  <PixelArrow className="w-3 h-3" />
                </a>
                {leadProject.links[1] && (
                  <a
                    href={leadProject.links[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn pixel-pill-ink h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 hover:bg-[var(--green)] hover:text-[#0a0a0a] transition-colors"
                  >
                    {leadProject.links[1].label}
                    <PixelArrow className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Featured Cards Grid: 3 cards × 380px + 2 × 30px gaps = 1200px exact */}
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pb-[60px] sm:pb-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between bg-[var(--paper)] border border-[var(--line)] transition-colors hover:border-[var(--purple)]"
            >
              <div>
                <a
                  href={project.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-[230px] overflow-hidden bg-[var(--surface)] border-b border-[var(--line)]"
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <GradeDistributionPreview />
                  )}
                </a>

                <div className="p-[20px] sm:p-[30px] space-y-[10px]">
                  <p className="editorial-kicker">{project.kicker}</p>
                  <h3 className="text-2xl font-medium tracking-[-0.025em]">
                    {project.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[var(--muted)]">
                    {project.story}
                  </p>
                </div>
              </div>

              <div className="px-[20px] sm:px-[30px] pb-[20px] sm:pb-[30px] pt-[10px] space-y-[20px]">
                <div className="flex flex-wrap gap-[10px]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`${pillClass(tag.tone)} h-[20px] px-[10px] font-mono text-[10px] tracking-[0.08em] font-medium inline-flex items-center`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-[20px] pt-[15px] border-t border-[var(--line)] font-mono text-xs uppercase tracking-[0.06em]">
                  {project.links.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 transition-colors ${
                        link.muted
                          ? "text-[var(--muted)] opacity-60 hover:opacity-100"
                          : idx === 0
                            ? "text-[var(--purple)] hover:text-[var(--green)] font-medium"
                            : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {link.label}
                      <PixelArrow className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Coming soon / In progress */}
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[40px] sm:py-[50px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
        <div className="lg:col-span-4 lg:pr-[40px] space-y-[10px]">
          <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.1]">
            Coming soon.
          </h3>
          <p className="editorial-kicker">IN PROGRESS · NOT PUBLIC YET</p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--paper)]">
          {upcomingWork.map((item) => (
            <div
              key={item.title}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-[15px] p-[20px]"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-medium text-base text-[var(--ink)]">
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--purple)]">
                    {item.area.join(" · ")}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>
              </div>

              <span className="pixel-pill pixel-pill-green h-[20px] px-[10px] font-mono text-[10px] uppercase tracking-[0.08em] font-medium inline-flex items-center shrink-0 self-start sm:self-center">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Earlier & Side Projects (400px label + 800px index on 1200px grid) */}
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[40px] sm:py-[60px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
        <div className="lg:col-span-4 lg:pr-[40px] space-y-[10px]">
          <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.1]">
            Earlier work and investigations.
          </h3>
          <p className="editorial-kicker">ARCHIVE · SIDE PROJECTS</p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--paper)]">
          {archiveProjects.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-[15px] p-[20px] hover:bg-[var(--purple-soft)] transition-colors"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-medium text-base group-hover:text-[var(--purple)] transition-colors">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--green)]">
                    {item.tools.join(" · ")}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink)] group-hover:text-[var(--purple)] inline-flex items-center gap-1.5 shrink-0">
                {item.linkLabel}
                <PixelArrow className="w-2.5 h-2.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
