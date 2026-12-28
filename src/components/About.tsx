import PhotoFigure from "@/components/PhotoFigure";
import { about, languages } from "@/data/portfolio";

export default function About() {
  const facts = [
    { label: "From", value: about.from },
    { label: "Studying @", value: about.studyingAt },
    { label: "Graduating", value: about.graduating },
    { label: "Languages", value: languages.map(({ name }) => name).join(", ") },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1280px] scroll-mt-8 px-5 py-20 sm:px-10 lg:py-28">
      <div className="grid gap-12 md:grid-cols-[1fr_280px] md:gap-10 lg:grid-cols-[1fr_380px] lg:gap-20">
        <div className="reveal-on-scroll">
          <h2 id="about-title" className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
            About me<span className="text-[var(--purple)]">.</span>
          </h2>
          <p className="mt-8 max-w-[30ch] text-[clamp(1.6rem,2.9vw,2.4rem)] leading-[1.15] tracking-[-0.03em] text-balance">
            {about.statement}
          </p>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[var(--muted)] text-pretty">{about.paragraph}</p>
          <dl className="mt-10 grid max-w-[56ch] grid-cols-2 gap-x-6 gap-y-6">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="editorial-kicker">{label}</dt>
                <dd className="mt-1.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal-on-scroll">
          <PhotoFigure photo={about.portrait} shape="aspect-[4/5]" sizes="(min-width: 1024px) 380px, (min-width: 768px) 280px, 100vw" />
        </div>
      </div>
    </section>
  );
}
