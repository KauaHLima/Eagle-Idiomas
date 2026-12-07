import {
  type TestimonialItem,
  type TestimonialVerificationSource,
  siteContent,
} from "@/content/site";

/**
 * AVISO PARA O DESENVOLVEDOR:
 * Depoimentos de menores exigem autorização expressa dos responsáveis legais antes da publicação.
 * Nunca adicione depoimentos fictícios e só preencha `verificationSource` quando existir
 * avaliação pública real no Google ou autorização por escrito arquivada.
 */

function deriveInitials(name: string, explicitInitials?: string): string {
  if (explicitInitials && explicitInitials.trim().length > 0) {
    return explicitInitials.trim().slice(0, 2).toUpperCase();
  }

  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);

  const first = parts[0]?.[0] ?? "E";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";

  return `${first}${last}`.toUpperCase();
}

function hasValidVerificationSource(
  source: TestimonialVerificationSource | null,
): source is TestimonialVerificationSource {
  if (source === null) {
    return false;
  }

  const trimmed = source.sourceRecord.trim();
  if (trimmed.length === 0 || trimmed.toUpperCase().includes("[CONFIRMAR")) {
    return false;
  }

  return true;
}

function StarRating({ stars }: { readonly stars: TestimonialItem["stars"] }) {
  return (
    <div
      role="img"
      aria-label={`${stars} de 5 estrelas`}
      className="inline-flex items-center gap-1"
    >
      {[1, 2, 3, 4, 5].map((position) => {
        const isFilled = position <= stars;
        return (
          <svg
            key={position}
            viewBox="0 0 20 20"
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 ${
              isFilled ? "fill-vermelho-estrela text-vermelho-estrela" : "fill-none text-tinta/25"
            }`}
          >
            <path
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
              d="M10 1.75l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.37l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.75Z"
            />
          </svg>
        );
      })}
    </div>
  );
}

export function TestimonialsSection() {
  const { testimonialsSection } = siteContent;
  const { items, emptyFallback } = testimonialsSection;

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="border-b border-filete-claro bg-papel py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="type-eyebrow text-azul-eagle">{testimonialsSection.eyebrow}</p>
          <h2 id="depoimentos-heading" className="type-h1 max-w-[22ch] text-balance text-tinta">
            {testimonialsSection.heading}
          </h2>
          <p className="max-w-[58ch] text-base text-tinta-secundaria">
            {testimonialsSection.intro}
          </p>
        </div>

        {items.length > 0 ? (
          /* Lista em colunas editoriais com alturas variadas conforme o tamanho real de cada relato (sem ícone de aspas) */
          <ul className="columns-1 gap-5 space-y-5 md:columns-2 lg:columns-3">
            {items.map((item, index) => {
              const isVerified = hasValidVerificationSource(item.verificationSource);
              const surfaceVariant =
                index % 2 === 0 ? "step-surface-light bg-branco" : "step-surface-muted";

              return (
                <li key={item.id} className="break-inside-avoid">
                  <article className={`${surfaceVariant} space-y-5 p-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StarRating stars={item.stars} />

                      {isVerified ? (
                        <span className="inline-flex items-center gap-1.5 rounded-control border border-filete-forte bg-papel-degrau px-2.5 py-0.5 text-xs font-semibold text-azul-eagle">
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M3.5 8.5l3 3 6-6.5" />
                          </svg>
                          <span>Verificado</span>
                        </span>
                      ) : null}
                    </div>

                    <blockquote className="text-base leading-relaxed text-tinta">
                      {item.text}
                    </blockquote>

                    <footer className="flex items-center gap-3 border-t border-filete-claro pt-4">
                      <div
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-filete-forte bg-papel-degrau font-heading text-sm font-bold text-azul-eagle"
                      >
                        {deriveInitials(item.studentName, item.initials)}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-tinta">
                          {item.studentName}
                        </p>
                        <p className="text-xs text-tinta-secundaria">{item.studiedPeriod}</p>
                      </div>
                    </footer>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          /* Estado honesto quando a lista está vazia: direciona para o perfil público no Google sem inventar relatos */
          <div className="rounded-surface border border-filete-forte bg-papel-degrau p-1.5">
            <div className="flex flex-col justify-between gap-8 rounded-[calc(var(--radius-surface)-6px)] border border-filete-claro bg-branco p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
              <div className="space-y-4">
                <div className="flex items-center gap-2" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      viewBox="0 0 20 20"
                      className="h-4 w-4 fill-vermelho-estrela text-vermelho-estrela"
                    >
                      <path d="M10 1.75l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.37l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.75Z" />
                    </svg>
                  ))}
                </div>

                <h3 className="type-h2 text-tinta">{emptyFallback.title}</h3>

                <p className="max-w-[60ch] text-base text-tinta-secundaria">
                  {emptyFallback.description}
                </p>

                {emptyFallback.googleProfileUrl.needsConfirmation &&
                emptyFallback.googleProfileUrl.confirmationNote ? (
                  <p className="inline-block rounded-surface border border-filete-claro bg-papel px-3 py-1.5 text-xs text-tinta-secundaria">
                    {emptyFallback.googleProfileUrl.confirmationNote}
                  </p>
                ) : null}
              </div>

              <div className="shrink-0">
                <a
                  href={emptyFallback.googleProfileUrl.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-control border border-tinta/15 bg-azul-eagle px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-vermelho-estrela sm:w-auto"
                >
                  <span>{emptyFallback.buttonLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
