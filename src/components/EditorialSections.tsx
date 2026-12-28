import { credentials, education, languages, participations } from "@/data/portfolio";

export default function EditorialSections() {
  const [degree] = education;
  const dates = [...new Set(credentials.map((credential) => credential.issued))];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto grid max-w-[1280px] scroll-mt-8 gap-10 px-5 pb-20 sm:px-10 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pb-28">
      <div className="reveal-on-scroll">
        <h2 id="about-title" className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
          About me<span className="text-[var(--purple)]">.</span>
        </h2>
        <p className="mt-6 max-w-[36ch] text-xl leading-snug tracking-tight sm:text-2xl">
          I’m from Mallorca and study in Valencia. A lot of my projects start with something I want to do on my Mac that doesn’t quite work yet.
        </p>
        <p className="mt-4 max-w-[42ch] leading-relaxed text-[var(--muted)]">
          One of those projects started with a racing wheel that wouldn’t push back. Now I’m working on getting the game itself to run natively.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {languages.map(({ name, level }) => (
            <li key={name}>{name} <span className="text-[var(--muted)]">· {level}</span></li>
          ))}
        </ul>
      </div>
      <div id="background" className="reveal-on-scroll">
        <h3 className="editorial-kicker mb-6">Education & credentials</h3>
        <ol className="ml-1 border-l border-[var(--line-strong)] pl-6">
          <li className="relative pb-7">
            <span aria-hidden="true" className="absolute top-1 -left-[29px] size-[9px] bg-[var(--purple)]" />
            <p className="editorial-kicker">{degree.period}</p>
            <h4 className="mt-1 text-lg leading-snug font-medium tracking-tight">{degree.program}</h4>
            <p className="mt-1 text-sm text-[var(--muted)]">{degree.institution}</p>
            <p className="mt-2 text-sm">{degree.highlights[0]}</p>
          </li>
          {dates.map((date) => (
            <li key={date} className="relative space-y-2 pb-7 last:pb-0">
              <span aria-hidden="true" className="absolute top-1 -left-[29px] size-[9px] bg-[var(--ink)]" />
              <p className="editorial-kicker">{date}</p>
              {credentials.filter((item) => item.issued === date).map((item) => (
                <details key={item.credentialId} className="text-sm">
                  <summary className="cursor-pointer marker:text-[var(--muted)]">
                    {item.title} <span className="text-[var(--muted)]">· {item.issuer}</span>
                  </summary>
                  <p className="mt-1 pl-4 font-mono text-xs break-all text-[var(--muted)]">
                    ID {item.credentialId}{item.expires && ` · Expires ${item.expires}`}
                  </p>
                </details>
              ))}
            </li>
          ))}
        </ol>
        <details className="mt-8 border-t border-[var(--line)] pt-5">
          <summary className="cursor-pointer font-medium">Events & programmes</summary>
          {participations.map((item) => (
            <article key={item.title} className="mt-5 text-sm">
              <p className="editorial-kicker">{item.period}</p>
              <h4 className="mt-1 font-medium">{item.title}</h4>
              <p className="mt-1 leading-relaxed text-[var(--muted)]">{item.summary}</p>
            </article>
          ))}
        </details>
      </div>
    </section>
  );
}
