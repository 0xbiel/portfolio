import {
  credentials,
  education,
  languages,
  participations,
  skillGroups,
  type CredentialItem,
} from "@/data/portfolio";

function IssuerLogo({ issuer }: { issuer: CredentialItem["issuer"] }) {
  if (issuer === "OpenAI") {
    return (
      <svg
        role="img"
        aria-label="OpenAI"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-[16px] h-[16px]"
      >
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-label="Anthropic"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-[16px] h-[16px]"
    >
      <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
    </svg>
  );
}

export default function EditorialSections() {
  return (
    <div id="background" className="scroll-mt-10">
      {/* Compact Skills */}
      <section>
        <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[50px] sm:py-[70px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
          <div className="lg:col-span-4 lg:pr-[40px] space-y-[10px]">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-[1.08]">
              Skills.
            </h2>
            <p className="editorial-kicker">LANGUAGES AND TOOLS</p>
          </div>

          <div className="lg:col-span-8 bg-[var(--paper)] border border-[var(--line)] divide-y divide-[var(--line)]">
            {skillGroups.map((group, groupIdx) => (
              <div
                key={group.label}
                className="px-[20px] sm:px-[30px] py-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-[15px]"
              >
                <span className="editorial-kicker shrink-0 sm:w-[190px]">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-[10px] flex-1">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`pixel-pill h-[20px] px-[10px] font-mono text-[10px] uppercase tracking-[0.08em] font-medium inline-flex items-center ${
                        groupIdx === 0 ? "pixel-pill-purple" : "pixel-pill-ink"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Languages */}
      <section>
        <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[50px] sm:py-[70px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
          <div className="lg:col-span-4 lg:pr-[40px] space-y-[10px]">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-[1.08]">
              Education.
            </h2>
            <p className="editorial-kicker">ACADEMIC AND LANGUAGES</p>
          </div>

          <div className="lg:col-span-8 space-y-[20px]">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="bg-[var(--paper)] border border-[var(--line)] p-[20px] sm:p-[30px] space-y-[10px]"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-base sm:text-lg font-medium tracking-[-0.02em]">
                    {edu.program}
                  </h3>
                  <span className="editorial-kicker shrink-0">{edu.period}</span>
                </div>
                <p className="text-sm text-[var(--muted)]">
                  {edu.institution} · {edu.location}
                </p>
                {edu.highlights.length > 0 && (
                  <div className="pt-[15px] border-t border-[var(--line)] space-y-2">
                    {edu.highlights.map((item) => (
                      <p
                        key={item}
                        className="text-sm leading-relaxed text-[var(--ink)] font-medium flex flex-wrap items-center gap-[10px]"
                      >
                        <span className="pixel-pill pixel-pill-green h-[20px] px-[10px] font-mono text-[10px] uppercase tracking-[0.08em] inline-flex items-center shrink-0">
                          AWARD
                        </span>
                        <span>{item}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Compact single-row Languages */}
            <div className="bg-[var(--paper)] border border-[var(--line)] px-[20px] sm:px-[30px] py-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <span className="editorial-kicker shrink-0">LANGUAGES</span>
              <div className="flex flex-wrap items-center gap-x-[20px] gap-y-1">
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-baseline gap-1.5"
                  >
                    <span className="font-medium text-[var(--ink)]">
                      {lang.name}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {lang.level}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathons, Programmes & Events */}
      <section>
        <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[50px] sm:py-[70px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
          <div className="lg:col-span-4 lg:pr-[40px] space-y-[10px]">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-[1.08]">
              Programmes and events.
            </h2>
            <p className="editorial-kicker">HACKATHONS AND COMPETITIONS</p>
          </div>

          <div className="lg:col-span-8 bg-[var(--paper)] border border-[var(--line)] divide-y divide-[var(--line)]">
            {participations.map((item) => (
              <div
                key={item.title}
                className="px-[20px] sm:px-[30px] py-[20px] space-y-[10px]"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-base font-medium tracking-[-0.02em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="font-mono text-xs text-[var(--purple)]">
                  {item.org}
                </p>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section>
        <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[40px] py-[50px] sm:py-[70px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-0">
          <div className="lg:col-span-4 lg:pr-[40px]">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-[1.08]">
              Credentials.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-[var(--paper)] border border-[var(--line)] divide-y divide-[var(--line)]">
              {credentials.map((cred) => (
                <div
                  key={cred.credentialId}
                  className="px-[20px] sm:px-[30px] py-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-[15px]"
                >
                  <div className="flex items-start gap-[15px] min-w-0">
                    <div
                      title={cred.issuer}
                      className="w-[30px] h-[30px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <IssuerLogo issuer={cred.issuer} />
                    </div>

                    <div className="space-y-1 min-w-0">
                      <h3 className="text-sm sm:text-[15px] font-medium text-[var(--ink)]">
                        {cred.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--muted)] break-all">
                        {cred.issuer} · ID {cred.credentialId}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] shrink-0 sm:pl-0 pl-[45px]">
                    {cred.issued}
                    {cred.expires ? ` to ${cred.expires}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
