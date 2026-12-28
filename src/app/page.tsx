import Grain from "@/components/Grain";
import About from "@/components/About";
import WorkShowcase from "@/components/WorkShowcase";
import EditorialSections from "@/components/EditorialSections";
import PixelBanner from "@/components/PixelBanner";
import { PixelArrow } from "@/components/PixelMark";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Fills exactly one screen: the grain takes whatever the text leaves free */}
        <div className="flex min-h-svh flex-col">
          <header id="top">
            <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] grid grid-cols-1 md:grid-cols-12 md:[align-items:last_baseline]">
              {/* Left: Main handle */}
              <div className="md:col-span-6 lg:col-span-7 reveal-on-load py-[30px] md:py-[40px] md:pr-[40px] flex items-center">
                <h1 className="text-[clamp(3.2rem,7vw,4.75rem)] font-medium tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
                  {profile.handle}
                  <span className="text-[var(--purple)]">.</span>
                </h1>
              </div>

              {/* Right: Metadata */}
              <div className="md:col-span-6 lg:col-span-5 reveal-on-load [--reveal-delay:120ms] pb-[24px] md:py-[30px] md:pl-[40px] flex flex-col md:items-end md:text-right">
                <div className="space-y-1 font-mono text-xs sm:text-[13px] tracking-[0.07em] uppercase text-[var(--ink)]">
                  <p>{profile.name}</p>
                  <p className="text-[var(--muted)]">{profile.heroSubtitleTop}</p>
                  <p className="text-[var(--muted)]">{profile.heroSubtitleBottom}</p>
                </div>
              </div>
            </div>
          </header>

          <div className="relative min-h-[240px] flex-1" aria-hidden="true">
            <Grain variant="horizon" />
          </div>

          {/* Intro statement fades up as the horizon settles, timed by Grain; the delay is only a fallback */}
          <section
            id="intro"
            data-after-horizon
            className="reveal-on-load [--reveal-delay:3000ms] w-full max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pt-[20px] pb-[30px] md:pb-[40px] flex flex-col gap-[24px] lg:flex-row lg:items-end lg:justify-between lg:gap-[40px]"
          >
            <p className="text-lg md:text-[1.35rem] tracking-[-0.012em] leading-[1.4] text-[var(--ink)] max-w-[50ch] text-balance">
              {profile.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[6px] sm:gap-x-[24px] shrink-0">
              <a
                href="#work"
                className="pixel-btn pixel-pill-purple h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                See selected work
                <PixelArrow className="w-3 h-3 rotate-[135deg]" />
              </a>
              <div className="flex gap-x-[18px] sm:gap-x-[24px]">
                {[
                  { label: "Email", href: `mailto:${profile.email}` },
                  { label: "GitHub", href: "https://github.com/0xbiel" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/bieloliver/" },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    {...(!href.startsWith("mailto:") && { target: "_blank", rel: "noopener noreferrer me" })}
                    className="h-[40px] font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--purple)] inline-flex items-center gap-1.5 transition-colors"
                  >
                    {label}
                    <PixelArrow className="w-2.5 h-2.5" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Primary Centerpiece: Projects */}
        <WorkShowcase />

        <About />

        {/* Background: education, credentials and events */}
        <EditorialSections />
      </main>

      {/* Contact banner, social links and still grain gradient */}
      <PixelBanner />
    </div>
  );
}
