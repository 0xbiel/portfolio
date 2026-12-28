import type { Metadata } from "next";
import Link from "next/link";
import PixelBanner from "@/components/PixelBanner";
import { PixelArrow } from "@/components/PixelMark";
import ProjectDemo from "@/components/ProjectDemo";
import { leadProject } from "@/data/portfolio";

const title = "How I built armGT | Biel Oliver";
const description =
  "How Gran Turismo 7 for PS4 came to run natively on Apple Silicon, and the problems solved along the way.";
const images = [{ url: "/images/armgt.jpg", width: 1920, height: 1080, alt: "Gran Turismo 7 running on a Mac with armGT" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://biel.codes/armgt" },
  openGraph: { title, description, url: "https://biel.codes/armgt", siteName: "0xbiel", type: "article", images },
  twitter: { card: "summary_large_image", title, description, creator: "@0xbiel", images },
};

// Pinned to a commit so the line numbers stay right as armGT changes
const repo = "https://github.com/0xbiel/armGT/blob/5cf37515e8c098fc394cb29044af12617b3b273d";

const problems = [
  {
    title: "The renderer was on the wrong CPU cores",
    paragraphs: [
      "At one point I couldn’t get much past 40 FPS, and I assumed translating the graphics was simply too heavy. Profiling said otherwise: the thread every frame waits for spent over a quarter of its cycles on the Mac’s slower efficiency cores.",
      "Asking macOS for high priority wasn’t enough. So the renderer now asks for a fixed slice of every frame: 12 milliseconds out of 16.7. That helps keep the thread on performance cores, though macOS can take it back if it overruns for long. Along with less work per draw and a better optimized build, it made races faster.",
    ],
    source: { label: "See the scheduling code", path: "daemon/src/renderer_bridge.cpp#L773-L796" },
  },
  {
    title: "Split screen copied every frame three times",
    paragraphs: [
      "Split screen was slow, which seemed fair for drawing two views. But the game draws each view into a corner of one larger image, then reads the whole image back. The renderer only knew about the corners, so it copied the image through the CPU three times per frame.",
      "Keeping it on the GPU made split screen about twice as fast.",
    ],
    source: { label: "See the fix", path: "metal-backend/src/metal_backend.mm#L5965-L5975" },
  },
  {
    title: "x86 and ARM disagree about order",
    paragraphs: [
      "On the PS4’s processor, when one thread writes data and then signals “ready”, other threads see them in that order. ARM doesn’t promise that. One game thread could see the signal before the data.",
      "The translated code was missing that guarantee in its vector and floating-point instructions. I added it, along with a stress test where two threads pass messages. In that test, millions of messages arrived before their data without the fix. With it, none did in a run of over 180 million.",
    ],
    source: { label: "See the ordering test", path: "tests/test_vector_order.py" },
  },
  {
    title: "The road was showing up on walls",
    paragraphs: [
      "On Tokyo Expressway at night, pieces of road and odd stripes appeared on walls. The game’s shaders use a number to pick which reflection to show, and it was being blended across each triangle like a colour. Blend two of those numbers and you can land on a completely unrelated reflection.",
      "The fix was to stop blending it: every pixel in a triangle now uses the number from its first corner.",
    ],
    source: { label: "See the shader compiler", path: "metal-backend/src/metal_spirv_compiler.cpp#L721-L746" },
  },
  {
    title: "Hosting a race without a second computer",
    paragraphs: [
      "In the game’s LAN mode, whoever hosts can’t drive. So armGT runs a second, hidden copy of the game with no window, picture or sound. It uses about 4 GB of memory and drops to background priority once the room is open.",
      "One Mac can now host a room and race in it at the same time. Racing between two separate Macs is still untested.",
    ],
    source: { label: "See the hidden host", path: "scripts/armgt_server.py#L36" },
  },
];

export default function ArmGT() {
  return (
    <div className="flex min-h-screen flex-col">
      <main id="top" className="mx-auto w-full max-w-[1280px] flex-1 px-5 pt-8 pb-20 sm:px-10 lg:pb-28">
        <Link href="/#armgt" className="inline-flex items-center gap-2 py-2 font-mono text-xs tracking-[0.07em] text-[var(--muted)] uppercase hover:text-[var(--purple)]">
          <PixelArrow className="size-2.5 -rotate-[135deg]" /> Biel Oliver
        </Link>
        <h1 className="reveal-on-load mt-10 text-[clamp(2.8rem,7vw,4.75rem)] leading-[0.98] font-medium tracking-[-0.045em] lg:mt-14">
          How I built armGT<span className="text-[var(--purple)]">.</span>
        </h1>
        <p className="reveal-on-load mt-6 max-w-[46ch] text-xl leading-snug tracking-tight text-[var(--muted)] [--reveal-delay:120ms] sm:text-2xl">
          Gran Turismo 7 is a PS4 game. I wanted to race it on my Mac, so I had to find out what was in the way.
        </p>
        <div className="mt-10 lg:mt-14">
          <ProjectDemo src={leadProject.video} poster={leadProject.poster} preview={leadProject.preview} />
        </div>

        <section aria-labelledby="rosetta" className="mt-16 grid gap-6 border-t border-[var(--line-strong)] pt-8 sm:pt-10 lg:mt-24 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <h2 id="rosetta" className="text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
            Getting rid of Wine and Rosetta
          </h2>
          <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
            <p>
              I started with an existing PS4 emulator for Windows, running through Wine and Rosetta. It worked, but every layer added its own overhead, and it was painfully slow.
            </p>
            <p>
              I could have kept tuning that. Instead I went after the layers themselves. armGT uses Rellume and LLVM to translate the game’s x86-64 code into ARM64 ahead of time, so nearly all of it is already native when you press Play. A separate process draws the game with Metal, sharing memory with it instead of sending everything across.
            </p>
            <p>
              Both Wine and Rosetta are gone. In the demo above, the game runs at about 38 to 48 FPS at 1080p on an M3 Pro.
            </p>
          </div>
        </section>

        <section aria-labelledby="problems" className="mt-16 lg:mt-24">
          <h2 id="problems" className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
            Five problems on the way<span className="text-[var(--purple)]">.</span>
          </h2>
          <ol className="mt-8 lg:mt-10">
            {problems.map((problem, index) => (
              <li key={problem.title} className="reveal-on-scroll grid gap-4 border-t border-[var(--line)] py-8 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-10">
                <h3 className="flex items-start gap-4 text-2xl leading-tight font-medium tracking-tight">
                  <span aria-hidden="true" className="pixel-pill mt-0.5 bg-[var(--ink)] px-2 py-1 font-mono text-xs tracking-normal text-[var(--paper)]">
                    {index + 1}
                  </span>
                  <span className="text-balance">{problem.title}</span>
                </h3>
                <div className="max-w-[62ch] space-y-4 leading-relaxed">
                  {problem.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <a href={`${repo}/${problem.source.path}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 text-sm font-medium underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--purple)]">
                    {problem.source.label} <PixelArrow className="size-2.5" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="pro" className="grid gap-4 border-t border-[var(--line-strong)] py-8 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-10">
          <h2 id="pro" className="text-2xl font-medium tracking-tight">Then I turned the graphics up</h2>
          <div className="max-w-[62ch] space-y-4 leading-relaxed">
            <p>
              armGT can now run the game with its PS4 Pro graphics, at up to 3200 × 1800. In a test race on an M3 Pro, it ran at about 39 FPS at 1440p and 31 FPS at 1800p.
            </p>
            <p>
              It’s still experimental and needs more memory, so it’s off by default.
            </p>
          </div>
        </section>

        <section aria-labelledby="credit" className="grid gap-4 border-t border-[var(--line-strong)] pt-8 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pt-10">
          <h2 id="credit" className="text-2xl font-medium tracking-tight">How the work is split</h2>
          <div className="max-w-[62ch] space-y-4 leading-relaxed">
            <p>
              I spot the bugs, work out what might be causing them, choose an approach and test the fix. LLMs help write the code.
            </p>
            <p>
              armGT builds on shadGT, SPIRV-Cross, Rellume and LLVM, and on what RyGT and shadPS4 learned about PS4 compatibility. It needs your own copy of the game.
            </p>
            <p className="flex flex-wrap gap-x-5 gap-y-1 pt-2">
              {[
                { label: "GitHub", href: "https://github.com/0xbiel/armGT" },
                { label: "Architecture", href: "https://github.com/0xbiel/armGT/blob/main/docs/ARCHITECTURE.md" },
                { label: "Changelog", href: "https://github.com/0xbiel/armGT/blob/main/CHANGELOG.md" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 text-sm font-medium underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--purple)]">
                  {label} <PixelArrow className="size-2.5" />
                </a>
              ))}
            </p>
          </div>
        </section>
      </main>
      <PixelBanner />
    </div>
  );
}
