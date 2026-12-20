import PixelWave from "@/components/PixelWave";
import WorkShowcase from "@/components/WorkShowcase";
import EditorialSections from "@/components/EditorialSections";
import PixelBanner from "@/components/PixelBanner";
import { PixelArrow } from "@/components/PixelMark";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Top Swiss Header Bar */}
        <header id="top" className="border-b border-[var(--line)] bg-[var(--paper)]">
          <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] grid grid-cols-1 md:grid-cols-12">
            {/* Left: Main handle */}
            <div className="md:col-span-6 lg:col-span-7 py-[30px] md:py-[40px] md:pr-[40px] flex items-center">
              <h1 className="text-[clamp(3.2rem,7vw,4.75rem)] font-medium tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
                {profile.handle}
                <span className="text-[var(--purple)]">.</span>
              </h1>
            </div>

            {/* Right: Metadata & tagline */}
            <div className="md:col-span-6 lg:col-span-5 py-[24px] md:py-[30px] md:pl-[40px] border-t md:border-t-0 md:border-l border-[var(--line)] flex flex-col justify-between gap-[20px]">
              <div className="space-y-1 font-mono text-xs sm:text-[13px] tracking-[0.07em] uppercase text-[var(--ink)]">
                <p>{profile.heroSubtitleTop}</p>
                <p className="text-[var(--muted)]">{profile.heroSubtitleBottom}</p>
              </div>

              <p className="text-sm leading-[1.5] text-[var(--muted)] max-w-[38ch]">
                {profile.heroNote}
              </p>
            </div>
          </div>
        </header>

        {/* Hero Wave + Intro share one continuous interactive pixel canvas */}
        <div className="relative">
          <PixelWave />

          {/* Hero wave spacer adapts per breakpoint so 2 to 3 intro lines show on every screen size */}
          <div
            data-wave-spacer
            className="h-[calc(100svh-390px)] min-h-[260px] md:h-[calc(100svh-320px)] md:min-h-[380px]"
            aria-hidden="true"
          />

          {/* Intro statement reveals about 1s after the hero wave sweeps in */}
          <section
            id="intro"
            className="reveal-after-hero relative z-10 max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pt-[30px] sm:pt-[40px] pb-[50px] sm:pb-[70px]"
          >
            <p className="text-[clamp(1.5rem,3.2vw,2.65rem)] font-normal tracking-[-0.028em] leading-[1.18] text-[var(--ink)] max-w-[36ch]">
              {profile.intro}
            </p>

            <div className="mt-[30px] flex flex-wrap items-center gap-[20px]">
              <a
                href="#work"
                className="pixel-btn pixel-pill-purple h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 hover:brightness-110 transition"
              >
                See selected work
                <PixelArrow className="w-3 h-3" />
              </a>
              <a
                href="https://www.linkedin.com/in/bieloliver/"
                target="_blank"
                rel="noopener noreferrer me"
                className="h-[40px] px-[10px] font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--green)] inline-flex items-center gap-1.5 transition-colors"
              >
                LinkedIn
                <PixelArrow className="w-2.5 h-2.5" />
              </a>
              <a
                href="https://github.com/0xbiel"
                target="_blank"
                rel="noopener noreferrer me"
                className="h-[40px] px-[10px] font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--purple)] inline-flex items-center gap-1.5 transition-colors"
              >
                GitHub
                <PixelArrow className="w-2.5 h-2.5" />
              </a>
            </div>
          </section>
        </div>

        {/* Primary Centerpiece: Projects */}
        <WorkShowcase />

        {/* Compact Background: Education & Credentials */}
        <EditorialSections />
      </main>

      {/* Pixel Contact Banner + Social Links */}
      <PixelBanner />
    </div>
  );
}
