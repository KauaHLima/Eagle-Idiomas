"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
  };
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * No servidor (SSG) e antes da hidratação, renderiza todas as etapas como lista estática
 * legível, evitando conteúdo invisível caso JS esteja desativado ou sob movimento reduzido.
 */
function getReducedMotionServerSnapshot(): boolean {
  return true;
}

export function InsideClassSection() {
  const { contact, insideClassSection } = siteContent;
  const { stages, realMedia } = insideClassSection;

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedIndices, setRevealedIndices] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // Em dispositivos com prefers-reduced-motion: reduce, nenhum JS de animação/observer roda.
    if (prefersReducedMotion) {
      return;
    }

    const elements = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (elements.length === 0) {
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        setRevealedIndices((prev) => {
          let changed = false;
          const next = new Set(prev);
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = Number((entry.target as HTMLElement).dataset.stageIndex);
              if (!Number.isNaN(idx) && !next.has(idx)) {
                next.add(idx);
                changed = true;
              }
            }
          }
          return changed ? next : prev;
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    );

    const activeRatios = new Map<number, number>();
    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.stageIndex);
          if (Number.isNaN(idx)) {
            continue;
          }
          if (entry.isIntersecting) {
            activeRatios.set(idx, entry.intersectionRatio);
          } else {
            activeRatios.delete(idx);
          }
        }

        let bestIdx: number | null = null;
        let bestRatio = -1;
        for (const [idx, ratio] of activeRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        }

        if (bestIdx !== null) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-22% 0px -42% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const element of elements) {
      revealObserver.observe(element);
      activeObserver.observe(element);
    }

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [prefersReducedMotion, stages.length]);

  const activeStage = stages[activeIndex] ?? stages[0];
  const progressFraction = stages.length > 0 ? (activeIndex + 1) / stages.length : 1;
  const progressPercent = Math.round(progressFraction * 100);

  return (
    <section
      id="como-sao-as-aulas"
      aria-labelledby="aula-por-dentro-heading"
      className="surface-dark relative overflow-clip border-b border-filete-escuro bg-tinta py-20 text-branco md:py-28"
    >
      {/* Estrutura discreta em linhas finas remetendo aos eixos geométricos da estrela da Eagle (sem brilho e sem roxo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 960"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Eixo diagonal principal da haste da estrela */}
          <line
            x1="180"
            y1="960"
            x2="690"
            y2="0"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />
          <line
            x1="690"
            y1="0"
            x2="1080"
            y2="960"
            stroke="rgba(255, 255, 255, 0.07)"
            strokeWidth="1"
          />
          {/* Eixo transversal da asa superior da estrela */}
          <line
            x1="0"
            y1="312"
            x2="1440"
            y2="312"
            stroke="rgba(255, 255, 255, 0.07)"
            strokeWidth="1"
          />
          {/* Contorno poligonal técnico da ponta direita */}
          <polyline
            points="782,312 1260,312 912,516 520,516"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />
          {/* Filete preciso em Vermelho Estrela marcando a ponta direita do emblema */}
          <line
            x1="880"
            y1="312"
            x2="1190"
            y2="312"
            stroke="var(--color-vermelho-estrela)"
            strokeWidth="1.5"
          />
          {/* Contorno sutil em Azul Eagle */}
          <polygon
            points="390,960 690,148 860,568 650,960"
            fill="var(--color-azul-eagle)"
            fillOpacity="0.16"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Barra compacta de progresso no mobile (somente quando movimento está ativo) */}
        {!prefersReducedMotion && activeStage ? (
          <div className="sticky top-[4.75rem] z-30 mb-8 rounded-surface border border-filete-escuro bg-tinta/95 px-4 py-3 lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium text-[#D5DAF0]">
                ETAPA {activeStage.number}/{ String(stages.length).padStart(2, "0") } · {activeStage.title}
              </span>
              <span className="font-mono text-xs font-medium text-branco">{progressPercent}%</span>
            </div>
            <div
              role="progressbar"
              aria-label="Progresso da leitura pelas etapas da aula"
              aria-valuemin={1}
              aria-valuemax={stages.length}
              aria-valuenow={activeIndex + 1}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-control bg-azul-escuro-eagle"
            >
              <div
                style={{ transform: `scaleX(${progressFraction})` }}
                className="h-full w-full origin-left bg-vermelho-estrela transition-transform duration-300"
              />
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda: cabeçalho + painel tipográfico de Raio-X e indicador de progresso */}
          <div
            className={`space-y-8 lg:col-span-5 ${
              prefersReducedMotion ? "" : "lg:sticky lg:top-28"
            }`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="type-eyebrow text-[#D5DAF0]">{insideClassSection.eyebrow}</p>
                <span className="rounded-control border border-filete-escuro bg-azul-escuro-eagle px-3 py-1 font-mono text-xs text-[#D5DAF0]">
                  {insideClassSection.totalDurationInfo.value}
                </span>
              </div>

              <h2 id="aula-por-dentro-heading" className="type-h1 text-balance text-branco">
                {insideClassSection.heading}
              </h2>

              <p className="text-base text-[#D5DAF0]">{insideClassSection.intro}</p>
            </div>

            {/* Painel tipográfico dinâmico (oculto no modo estático reduzido para evitar repetição desnecessária) */}
            {!prefersReducedMotion && activeStage ? (
              <div className="rounded-surface border border-filete-escuro bg-azul-escuro-eagle p-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-filete-escuro pb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-[clamp(3.75rem,7vw,5.75rem)] font-bold leading-none tracking-[-0.04em] text-branco">
                      {activeStage.number}
                    </span>
                    <span className="font-mono text-sm text-[#D5DAF0]">
                      / {String(stages.length).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#D5DAF0]">
                    {activeStage.durationInfo.value}
                  </span>
                </div>

                <p className="mt-5 font-heading text-xl font-semibold leading-snug text-branco sm:text-2xl">
                  “{activeStage.visualStatement}”
                </p>

                {/* Barra de progresso desktop + atalhos de etapa por teclado */}
                <div className="mt-6 space-y-3">
                  <div
                    role="progressbar"
                    aria-label="Progresso pelas etapas da aula"
                    aria-valuemin={1}
                    aria-valuemax={stages.length}
                    aria-valuenow={activeIndex + 1}
                    className="h-1.5 w-full overflow-hidden rounded-control bg-tinta"
                  >
                    <div
                      style={{ transform: `scaleX(${progressFraction})` }}
                      className="h-full w-full origin-left bg-vermelho-estrela transition-transform duration-300"
                    />
                  </div>

                  <div
                    role="group"
                    aria-label="Ir diretamente para uma etapa da aula"
                    className="flex flex-wrap gap-2 pt-1"
                  >
                    {stages.map((stage, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <a
                          key={stage.id}
                          href={`#${stage.id}`}
                          aria-current={isCurrent ? "step" : undefined}
                          className={`inline-flex min-h-[44px] min-w-[48px] items-center justify-center rounded-control border px-3 font-mono text-xs font-medium transition-colors duration-150 ${
                            isCurrent
                              ? "border-branco bg-azul-eagle text-branco"
                              : "border-filete-escuro bg-tinta text-[#D5DAF0] hover:border-branco/40 hover:text-branco"
                          }`}
                        >
                          {stage.number}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Slot exclusivo para foto ou vídeo real de aula (quando existir; sem ilustrações genéricas) */}
            {realMedia ? (
              <figure className="overflow-hidden rounded-surface border border-filete-escuro bg-azul-escuro-eagle">
                {realMedia.kind === "video" ? (
                  <video
                    src={realMedia.src}
                    poster={realMedia.posterSrc}
                    controls
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={realMedia.src}
                      alt={realMedia.altOrCaption}
                      fill
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <figcaption className="border-t border-filete-escuro px-4 py-3 text-xs text-[#D5DAF0]">
                  {realMedia.altOrCaption}
                </figcaption>
              </figure>
            ) : null}

            <div className="space-y-4">
              <p className="rounded-surface border border-filete-escuro bg-azul-escuro-eagle/80 px-4 py-3 text-xs text-[#D5DAF0]">
                {insideClassSection.confirmationBanner}
              </p>

              <a
                href={contact.whatsapp.experimentalClassHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-branco/20 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{insideClassSection.ctaLabel}</span>
              </a>
            </div>
          </div>

          {/* Coluna direita: lista ordenada das etapas da aula (estática em reduced-motion; revelada na rolagem no modo padrão) */}
          <div className="lg:col-span-7">
            <ol className="space-y-5 sm:space-y-6">
              {stages.map((stage, index) => {
                const isRevealed = prefersReducedMotion || revealedIndices.has(index);
                const isActive = !prefersReducedMotion && activeIndex === index;

                const revealStateClass = isRevealed
                  ? "inside-stage-revealed"
                  : "inside-stage-unrevealed";

                const surfaceClass = isActive
                  ? "border-branco/40 border-l-4 border-l-vermelho-estrela bg-azul-eagle/65"
                  : "border-filete-escuro bg-azul-escuro-eagle";

                return (
                  <li
                    key={stage.id}
                    id={stage.id}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    data-stage-index={index}
                    className={`inside-stage-card scroll-mt-32 rounded-surface border p-6 sm:p-8 ${surfaceClass} ${revealStateClass}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-filete-escuro pb-4">
                      <span className="font-heading text-3xl font-bold leading-none tracking-tight text-branco sm:text-4xl">
                        {stage.number}
                      </span>

                      {/* Monoespaçada usada estritamente para carregar informação de bloco/duração */}
                      <span className="rounded-control border border-filete-escuro bg-tinta px-3 py-1 font-mono text-xs text-[#D5DAF0]">
                        {stage.durationInfo.value}
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      <h3 className="font-heading text-xl font-bold leading-snug text-branco sm:text-2xl">
                        {stage.title}
                      </h3>

                      <p className="font-heading text-base font-semibold text-[#E8ECFA] sm:text-lg">
                        {stage.visualStatement}
                      </p>

                      <p className="text-base text-[#D5DAF0]">{stage.description.value}</p>

                      <p className="rounded-surface border border-filete-escuro bg-tinta/85 px-3.5 py-2.5 text-xs text-[#C7CFE8]">
                        {stage.practicalExample.value}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
