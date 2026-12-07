import Image from "next/image";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";

export function HeroSection() {
  const { contact, hero } = siteContent;
  const hasRealPhoto = Boolean(hero.visual.realPhotoSrc);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-filete-claro bg-papel pb-16 pt-28 sm:pt-32 md:pb-24 lg:pt-36"
    >
      {/* Recorte arquitetônico em grande escala da diagonal da estrela (Azul Eagle + Vermelho Estrela) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] select-none lg:block"
      >
        <svg
          viewBox="0 0 800 720"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Plano estrutural de base em degrau de Papel */}
          <polygon points="210,720 530,0 800,0 800,720" fill="var(--color-papel-degrau)" />
          <line
            x1="210"
            y1="720"
            x2="530"
            y2="0"
            stroke="var(--color-filete-forte)"
            strokeWidth="1.5"
          />
          {/* Haste diagonal ascendente da estrela (Azul Eagle) */}
          <polygon
            points="430,720 625,84 712,265 568,720"
            fill="var(--color-azul-eagle)"
            fillOpacity="0.09"
          />
          {/* Ponta lateral direita da estrela separada por canal negativo (Vermelho Estrela) */}
          <polygon
            points="664,228 800,228 800,318 706,348"
            fill="var(--color-vermelho-estrela)"
            fillOpacity="0.12"
          />
        </svg>
      </div>

      {/* Entrada única do bloco Hero ao carregar a página (zero cascata elemento a elemento) */}
      <div className="hero-entrance relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:px-8">
        {/* Coluna de proposta de valor e conversão */}
        <div className="space-y-6 lg:col-span-7">
          <h1
            id="hero-heading"
            className="max-w-[18ch] text-balance font-heading text-[clamp(1.9rem,4.4vw+0.5rem,3.65rem)] font-bold leading-[1.08] tracking-[-0.028em] text-tinta"
          >
            {hero.headline}
          </h1>

          {/* Faixa curta de fatos reais imediatamente abaixo do título */}
          <ul
            aria-label="Fatos sobre a Eagle Idiomas"
            className="flex flex-wrap items-center gap-2"
          >
            {hero.facts.map((fact) => {
              const isOpenEnrollment = fact === "Matrículas abertas";
              return (
                <li
                  key={fact}
                  className="inline-flex items-center gap-2 rounded-control border border-filete-claro bg-branco px-3.5 py-1.5 text-[0.8125rem] font-medium text-tinta sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-control ${
                      isOpenEnrollment ? "bg-vermelho-estrela" : "bg-azul-eagle"
                    }`}
                  />
                  <span>{fact}</span>
                </li>
              );
            })}
          </ul>

          {/* Subtítulo em frase única */}
          <p className="type-lead max-w-[54ch] text-tinta-secundaria">{hero.subheadline}</p>

          {/* Ações principais (mínimo >= 48px de altura em 360px e desktop) */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={contact.whatsapp.experimentalClassHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:min-h-[52px] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{hero.primaryCtaLabel}</span>
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-control border border-filete-forte border-b-2 bg-branco px-6 text-base font-semibold text-azul-eagle transition-colors duration-150 hover:bg-papel-degrau sm:min-h-[52px] sm:w-auto"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Coluna visual: moldura estruturada pela diagonal recortada da estrela */}
        <div className="lg:col-span-5">
          <figure className="rounded-surface border border-filete-forte bg-papel-degrau p-1.5">
            <div className="overflow-hidden rounded-[calc(var(--radius-surface)-6px)] border border-filete-claro bg-branco">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-tinta sm:aspect-[16/10] lg:aspect-[10/9]">
                {hasRealPhoto && hero.visual.realPhotoSrc ? (
                  <>
                    <Image
                      src={hero.visual.realPhotoSrc}
                      alt={hero.visual.realPhotoAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover"
                    />
                    {/* Assinatura geométrica discreta da diagonal no canto superior quando houver foto */}
                    <svg
                      viewBox="0 0 160 120"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0 h-24 w-32"
                    >
                      <polygon points="36,0 108,0 64,96 0,96" fill="var(--color-azul-eagle)" />
                      <polygon points="118,0 160,0 160,48 96,68" fill="var(--color-vermelho-estrela)" />
                    </svg>
                  </>
                ) : (
                  /* Placeholder estrutural da paleta com a diagonal recortada da estrela em escala grande */
                  <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
                    <svg
                      viewBox="0 0 600 480"
                      fill="none"
                      preserveAspectRatio="xMidYMid slice"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <rect width="600" height="480" fill="var(--color-tinta)" />

                      {/* Grande diagonal ascendente da estrela em Azul Eagle */}
                      <polygon
                        points="58,480 318,-24 446,248 338,480"
                        fill="var(--color-azul-eagle)"
                      />

                      {/* Faceta interna profunda inspirada no recorte da águia */}
                      <polygon
                        points="126,480 288,184 358,252 238,480"
                        fill="var(--color-tinta)"
                      />

                      {/* Canal negativo claro + asa diagonal direita em Vermelho Estrela */}
                      <polygon
                        points="382,156 624,156 624,254 434,316"
                        fill="var(--color-vermelho-estrela)"
                      />
                      <line
                        x1="342"
                        y1="52"
                        x2="452"
                        y2="286"
                        stroke="var(--color-papel)"
                        strokeWidth="10"
                      />

                      {/* Guias finas de enquadramento fotográfico */}
                      <rect
                        x="20"
                        y="20"
                        width="560"
                        height="440"
                        rx="12"
                        stroke="var(--color-filete-escuro)"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-control border border-filete-escuro bg-tinta px-3 py-1 text-xs font-semibold text-branco">
                        {hero.visual.placeholderBadge}
                      </span>
                    </div>

                    <div className="relative z-10 rounded-surface border border-filete-escuro bg-tinta/95 p-4 text-branco">
                      <p className="font-heading text-base font-semibold leading-snug sm:text-lg">
                        {hero.visual.placeholderTitle}
                      </p>
                      <p className="mt-1 text-xs text-branco-secundario sm:text-sm">
                        Londrina-PR · Presencial &amp; Online
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <figcaption className="border-t border-filete-claro bg-branco px-4 py-3 text-xs leading-relaxed text-tinta-secundaria sm:px-5 sm:text-[0.8125rem]">
                {hero.visual.caption}
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
