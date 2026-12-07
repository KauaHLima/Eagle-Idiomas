import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";

export function HowToStartSection() {
  const { stepsSection } = siteContent;
  const { steps } = stepsSection;

  return (
    <section
      id="como-comecar"
      aria-labelledby="como-comecar-heading"
      className="border-b border-filete-claro bg-papel-degrau py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção + selo de confirmação da sequência */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="type-eyebrow text-azul-eagle">{stepsSection.eyebrow}</p>
              {stepsSection.confirmationBadge.needsConfirmation ? (
                <span className="rounded-control border border-filete-forte bg-branco px-3 py-0.5 text-xs font-semibold text-azul-eagle">
                  {stepsSection.confirmationBadge.value}
                </span>
              ) : null}
            </div>

            <h2 id="como-comecar-heading" className="type-h1 max-w-[22ch] text-balance text-tinta">
              {stepsSection.heading}
            </h2>
          </div>
        </div>

        {/* Linha do tempo: vertical no celular (< lg) e horizontal em 4 colunas no desktop (lg:) */}
        <ol className="grid grid-cols-1 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.number}
                className={`relative pl-14 lg:pl-0 ${isLast ? "pb-0" : "pb-8 lg:pb-0"}`}
              >
                {/* Conector vertical no mobile/tablet */}
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-[19px] top-10 w-[2px] bg-filete-forte lg:hidden"
                  />
                ) : null}

                {/* Conector horizontal no desktop */}
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 left-10 top-[19px] hidden h-[2px] bg-filete-forte lg:block"
                  />
                ) : null}

                {/* Marcador numérico sequencial (sem ícones decorativos) */}
                <div
                  className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-control border font-mono text-sm font-medium lg:static lg:mb-5 ${
                    isLast
                      ? "border-vermelho-estrela bg-vermelho-estrela text-branco"
                      : "border-filete-forte bg-branco text-azul-eagle"
                  }`}
                >
                  {step.number}
                </div>

                {/* Conteúdo do passo com uma única frase */}
                <div className="step-surface-light flex h-full flex-col justify-start gap-2.5 bg-branco p-5 sm:p-6 lg:h-[calc(100%-3.75rem)]">
                  <h3 className="type-h3 text-tinta">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-tinta-secundaria sm:text-base">
                    {step.sentence}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* CTA final com mensagem pré-preenchida exata */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-filete-claro pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-tinta-secundaria">
            Atendimento direto com a secretaria da unidade Londrina pelo WhatsApp.
          </p>

          <a
            href={stepsSection.ctaWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-7 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>{stepsSection.ctaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
