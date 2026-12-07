"use client";

import Image from "next/image";
import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { type GalleryPaletteTone, siteContent } from "@/content/site";

function getPlaceholderToneClasses(tone: GalleryPaletteTone): {
  readonly block: string;
  readonly badge: string;
  readonly indexText: string;
  readonly frameBorder: string;
} {
  switch (tone) {
    case "papel":
      return {
        block: "bg-papel text-tinta",
        badge: "border-filete-forte bg-branco text-tinta",
        indexText: "text-azul-eagle",
        frameBorder: "border-tinta/15",
      };
    case "azul-eagle":
      return {
        block: "bg-azul-eagle text-branco",
        badge: "border-filete-escuro bg-tinta/85 text-branco",
        indexText: "text-[#D5DAF0]",
        frameBorder: "border-branco/18",
      };
    case "azul-escuro":
      return {
        block: "bg-azul-escuro-eagle text-branco",
        badge: "border-filete-escuro bg-tinta text-branco",
        indexText: "text-[#D5DAF0]",
        frameBorder: "border-branco/18",
      };
    case "tinta":
      return {
        block: "bg-tinta text-branco",
        badge: "border-filete-escuro bg-azul-escuro-eagle text-branco",
        indexText: "text-[#D5DAF0]",
        frameBorder: "border-branco/18",
      };
  }
}

export function SchoolGallerySection() {
  const { gallerySection } = siteContent;
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const rafId = window.requestAnimationFrame(syncScrollControls);
    track.addEventListener("scroll", syncScrollControls, { passive: true });
    window.addEventListener("resize", syncScrollControls);

    return () => {
      window.cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", syncScrollControls);
      window.removeEventListener("resize", syncScrollControls);
    };
  }, [syncScrollControls]);

  const getScrollBehavior = (): ScrollBehavior => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return "auto";
    }
    return "smooth";
  };

  const scrollByStep = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 320;
    const delta = direction === "next" ? step : -step;

    track.scrollBy({
      left: delta,
      behavior: getScrollBehavior(),
    });
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByStep("next");
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByStep("prev");
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      track.scrollTo({ left: 0, behavior: getScrollBehavior() });
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      track.scrollTo({ left: track.scrollWidth, behavior: getScrollBehavior() });
    }
  };

  return (
    <section
      id="a-escola"
      aria-labelledby="dentro-da-eagle-heading"
      className="surface-dark border-b border-filete-escuro bg-tinta py-20 text-branco md:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + controles de seta acessíveis (sem rolagem automática) */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="type-eyebrow text-[#D5DAF0]">{gallerySection.eyebrow}</p>
            <h2 id="dentro-da-eagle-heading" className="type-h1 max-w-[22ch] text-balance text-branco">
              {gallerySection.heading}
            </h2>
            <p className="max-w-[58ch] text-base text-[#D5DAF0]">{gallerySection.intro}</p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByStep("prev")}
              disabled={!canScrollPrev}
              aria-label={gallerySection.controls.prevAriaLabel}
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-control border border-filete-escuro bg-azul-escuro-eagle text-branco transition-colors duration-150 hover:border-branco/50 hover:bg-azul-eagle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollByStep("next")}
              disabled={!canScrollNext}
              aria-label={gallerySection.controls.nextAriaLabel}
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-control border border-filete-escuro bg-azul-escuro-eagle text-branco transition-colors duration-150 hover:border-branco/50 hover:bg-azul-eagle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Faixa rolável por toque, setas ou teclado (ArrowLeft / ArrowRight / Home / End) */}
        <ul
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carrossel"
          aria-label={gallerySection.controls.carouselAriaLabel}
          onKeyDown={handleTrackKeyDown}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 [scrollbar-width:thin] sm:gap-5"
        >
          {gallerySection.items.map((item) => {
            const toneClasses = getPlaceholderToneClasses(item.paletteTone);

            return (
              <li
                key={item.id}
                className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-[312px] sm:max-w-none lg:w-[336px]"
              >
                <figure className="flex h-full flex-col overflow-hidden rounded-surface border border-filete-escuro bg-azul-escuro-eagle">
                  {/* Área vertical 4:5 com dimensões fixas para evitar salto de layout */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-filete-escuro">
                    {item.photoSrc ? (
                      <Image
                        src={item.photoSrc}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        sizes="(min-width: 1024px) 336px, (min-width: 640px) 312px, 78vw"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={item.alt}
                        className={`relative flex h-full w-full flex-col justify-between p-5 ${toneClasses.block}`}
                      >
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-3.5 rounded-[calc(var(--radius-surface)-8px)] border ${toneClasses.frameBorder}`}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          <span className={`font-mono text-xs font-medium ${toneClasses.indexText}`}>
                            {item.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-0.5 w-7 bg-vermelho-estrela"
                          />
                        </div>

                        <div className="relative z-10 space-y-2">
                          <span
                            className={`inline-block rounded-control border px-3.5 py-1.5 text-xs font-semibold ${toneClasses.badge}`}
                          >
                            {item.placeholderLegend}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <figcaption className="flex flex-1 flex-col justify-between gap-1.5 p-5">
                    <h3 className="font-heading text-lg font-bold leading-snug text-branco">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#D5DAF0]">{item.caption}</p>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
