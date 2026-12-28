import PhotoFigure from "@/components/PhotoFigure";
import { credentials, education, eventPhoto, experience, participations } from "@/data/portfolio";

export default function EditorialSections() {
  const [degree] = education;

  return (
    <section id="background" aria-labelledby="background-title" className="mx-auto max-w-[1280px] scroll-mt-8 px-5 pb-20 sm:px-10 lg:pb-28">
      <div className="grid gap-10 border-t border-[var(--line-strong)] pt-8 sm:pt-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="reveal-on-scroll lg:sticky lg:top-8 lg:self-start">
          <h2 id="background-title" className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
            Background<span className="text-[var(--purple)]">.</span>
          </h2>
          <div className="mt-10 hidden lg:block">
            <PhotoFigure photo={eventPhoto} shape="aspect-[3/2]" sizes="(min-width: 1024px) 450px, 100vw" />
          </div>
        </div>
        <div className="reveal-on-scroll lg:pt-3">
          <h3 className="editorial-kicker">Experience</h3>
          <div className="mt-3 grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-x-6">
            <h4 className="text-xl leading-snug font-medium tracking-tight">{experience.org}</h4>
            <p className="text-sm text-[var(--muted)]">{experience.title}</p>
            <p className="text-sm text-[var(--muted)] sm:col-start-2 sm:row-start-1">{experience.period}</p>
            <p className="mt-1 max-w-[62ch] leading-relaxed sm:col-span-2">{experience.summary}</p>
            <p className="mt-1 font-mono text-[11px] tracking-wider text-[var(--muted)] uppercase sm:col-span-2">
              {experience.tools.join(" · ")}
            </p>
          </div>

          <div className="mt-10 lg:hidden">
            <PhotoFigure photo={eventPhoto} shape="aspect-[3/2]" sizes="(min-width: 1024px) 450px, 100vw" />
          </div>

          <h3 className="editorial-kicker mt-10">Education</h3>
          <h4 className="mt-3 text-xl leading-snug font-medium tracking-tight">{degree.program}</h4>
          <p className="mt-1 text-sm text-[var(--muted)]">{degree.institution}, {degree.location} · {degree.period}</p>
          <p className="mt-2">{degree.highlights[0]}</p>

          <h3 className="editorial-kicker mt-10">Competitions & programmes</h3>
          {participations.map((item) => (
            <article key={item.title} className="mt-4 grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-x-6">
              <h4 className="font-medium">{item.title}</h4>
              <p className="text-sm text-[var(--muted)]">{item.period}</p>
              <p className="text-sm sm:col-span-2">{item.org}</p>
              <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--muted)] sm:col-span-2">{item.summary}</p>
            </article>
          ))}

          <details className="mt-8 border-t border-[var(--line)] pt-2 text-sm">
            <summary className="cursor-pointer py-3 font-medium">Courses ({credentials.length})</summary>
            <ul className="mt-1 space-y-2">
              {credentials.map((item) => (
                <li key={item.credentialId}>
                  {item.title} <span className="text-[var(--muted)]">· {item.issuer}, {item.issued}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
