import { profile } from "@/data/portfolio";
import { PixelArrow } from "@/components/PixelMark";

export default function PixelBanner() {
  return (
    <footer id="contact" className="scroll-mt-10">
      <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] pt-[50px] sm:pt-[70px] pb-[60px] sm:pb-[80px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[20px] mb-[40px]">
          <div className="space-y-[10px]">
            <p className="editorial-kicker">GET IN TOUCH</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.06]">
              Have a question or want to say hi?
            </h2>
          </div>

          <a
            href={profile.socials[0].href}
            target="_blank"
            rel="noopener noreferrer me"
            className="pixel-btn pixel-pill-purple h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 hover:brightness-110 transition self-start sm:self-auto shrink-0"
          >
            Connect on LinkedIn
            <PixelArrow className="w-3 h-3" />
          </a>
        </div>

        {/* Socials Row: 4 cols × 300px = 1200px exact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)] bg-[var(--paper)]">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer me"
              className="group p-[20px] border-r border-b border-[var(--line)] flex flex-col gap-1.5 hover:bg-[var(--purple-soft)] transition-colors"
            >
              <span className="editorial-kicker flex items-center justify-between">
                {social.label}
                <PixelArrow className="w-2.5 h-2.5 opacity-50 group-hover:opacity-100 group-hover:text-[var(--purple)] transition" />
              </span>
              <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--purple)] transition-colors truncate">
                {social.value}
              </span>
            </a>
          ))}
        </div>

        {/* Bottom colophon */}
        <div className="mt-[30px] flex flex-col sm:flex-row items-center justify-between gap-[10px] font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
          <span>
            {profile.name} · {profile.handle}
          </span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
