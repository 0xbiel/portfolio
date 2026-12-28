import { profile } from "@/data/portfolio";
import Grain from "@/components/Grain";
import { PixelArrow } from "@/components/PixelMark";

export default function PixelBanner() {
  return (
    <footer id="contact" className="text-[var(--ink)]">
      <div className="reveal-on-scroll mx-auto grid max-w-[1280px] grid-cols-1 px-5 sm:px-10 md:grid-cols-12">
        <div className="flex items-center py-[30px] md:col-span-6 md:py-10 md:pr-10 lg:col-span-7">
          <h2 className="text-[clamp(3.2rem,7vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.045em]">
            Say hi<span className="text-[var(--purple)]">.</span>
          </h2>
        </div>
        <div className="flex flex-col items-start justify-between gap-5 pb-6 md:col-span-6 md:py-[30px] md:pl-10 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="pixel-btn pixel-pill-purple inline-flex h-10 items-center gap-2 px-5 text-sm font-medium transition-colors"
            >
              Email me <PixelArrow className="size-3" />
            </a>
          </div>
          <a href={`mailto:${profile.email}`} className="py-2 font-mono text-xs hover:text-[var(--purple)] sm:text-[13px]">
            {profile.email}
          </a>
          <p className="max-w-[38ch] text-sm leading-[1.5] text-[var(--muted)]">
            Trying one of my projects or building something similar? I’d love to hear from you.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4 font-mono text-[11px] tracking-[0.07em] text-[var(--muted)] uppercase sm:text-xs md:col-span-12">
          <nav aria-label="Social profiles" className="flex flex-wrap gap-x-4 sm:gap-6">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-1.5 py-2 hover:text-[var(--ink)]"
              >
                {social.label}<PixelArrow className="size-2.5" />
              </a>
            ))}
          </nav>
          <a href="#top" className="inline-flex items-center gap-2 py-2 hover:text-[var(--ink)]">
            Back to top <PixelArrow className="size-3 -rotate-45" />
          </a>
        </div>
      </div>
      <div className="relative h-[260px] md:h-[380px]" aria-hidden="true">
        <Grain variant="footer" />
      </div>
    </footer>
  );
}
