"use client";

import { type KeyboardEvent, useRef, useState } from "react";
import { siteContent } from "@/content/site";

export function FaqSection() {
  const { faqSection } = siteContent;
  const { items } = faqSection;

  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => {
    const firstId = items[0]?.id;
    return firstId ? new Set([firstId]) : new Set();
  });

  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleHeaderKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      triggerRefs.current[(index + 1) % items.length]?.focus();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      triggerRefs.current[(index - 1 + items.length) % items.length]?.focus();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      triggerRefs.current[0]?.focus();
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      triggerRefs.current[items.length - 1]?.focus();
    }
  };

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-heading"
      className="border-b border-filete-claro bg-papel-degrau py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Cabeçalho lateral */}
          <div className="space-y-3 lg:col-span-4">
            <p className="type-eyebrow text-azul-eagle">{faqSection.eyebrow}</p>
            <h2 id="faq-heading" className="type-h1 text-balance text-tinta">
              {faqSection.heading}
            </h2>
            <p className="text-base text-tinta-secundaria">{faqSection.intro}</p>
          </div>

          {/* Acordeão acessível por teclado (Enter/Space, ArrowUp/ArrowDown, Home/End, aria-expanded) */}
          <div className="space-y-3 lg:col-span-8">
            {items.map((item, index) => {
              const isOpen = openIds.has(item.id);
              const triggerId = `${item.id}-trigger`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-surface border border-filete-claro bg-branco"
                >
                  <h3>
                    <button
                      ref={(node) => {
                        triggerRefs.current[index] = node;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      onKeyDown={(event) => handleHeaderKeyDown(event, index)}
                      className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-tinta transition-colors duration-150 hover:bg-papel sm:px-6 sm:text-lg"
                    >
                      <span>{item.question}</span>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-control border transition-transform duration-200 ${
                          isOpen
                            ? "rotate-45 border-azul-eagle bg-azul-eagle text-branco"
                            : "border-filete-forte bg-papel text-azul-eagle"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          className="h-4 w-4"
                        >
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className="border-t border-filete-claro bg-branco px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <p className="text-sm leading-relaxed text-tinta-secundaria sm:text-base">
                      {item.answer.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
