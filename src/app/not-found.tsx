import Link from "next/link";
import { PixelArrow } from "@/components/PixelMark";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex items-center">
        <div className="max-w-[1280px] w-full mx-auto px-[20px] sm:px-[40px] py-[80px] space-y-[20px]">
          <span className="editorial-kicker block">ERROR 404</span>

          <h1 className="text-5xl sm:text-7xl font-medium tracking-[-0.04em] leading-[0.95]">
            Page not found<span className="text-[var(--purple)]">.</span>
          </h1>

          <p className="text-base sm:text-lg max-w-md leading-relaxed text-[var(--muted)]">
            This route doesn&apos;t exist. Head back home to see selected projects and
            background.
          </p>

          <div className="pt-[10px]">
            <Link
              href="/"
              className="pixel-btn pixel-pill-purple h-[40px] px-[20px] text-sm font-medium inline-flex items-center gap-2 hover:brightness-110 transition"
            >
              Back home
              <PixelArrow className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
