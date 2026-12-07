"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { type NavSectionId, siteContent } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingPillNav() {
  const { brand, contact, navigation } = siteContent;
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerContainerRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sectionIds = navigation.items.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<NavSectionId, number>();

    const pickActiveSection = () => {
      const firstElement = elements[0];
      if (firstElement && window.scrollY < firstElement.offsetTop - 160) {
        setActiveSection(null);
        return;
      }

      const isNearPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (isNearPageBottom) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) {
          setActiveSection(lastId);
          return;
        }
      }

      let bestId: NavSectionId | null = null;
      let bestRatio = -1;

      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id);
        if (ratio !== undefined && ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId !== null) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as NavSectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }
        pickActiveSection();
      },
      {
        rootMargin: "-108px 0px -48% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [navigation.items]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const container = headerContainerRef.current;
      if (container && event.target instanceof Node && !container.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div ref={headerContainerRef} className="pointer-events-auto mx-auto w-full max-w-5xl">
        <nav
          aria-label="Navegação principal"
          className="rounded-control border border-filete-forte bg-papel-degrau p-1"
        >
          <div className="flex items-center justify-between gap-2 rounded-control border border-filete-claro bg-branco px-2.5 py-1.5 sm:px-3">
            {/* Marca à esquerda (eagle-symbol.png nativo 150x150 exibido em 36x36 sem ampliação) */}
            <a
              href="#topo"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-control px-2 py-1 text-tinta transition-colors duration-150 hover:bg-papel"
            >
              <Image
                src={brand.assets.symbolSrc}
                alt=""
                width={36}
                height={36}
                priority
                className="h-9 w-9 shrink-0 rounded-control border border-filete-claro bg-branco object-contain"
              />
              <span className="font-heading text-base font-bold tracking-tight text-azul-eagle sm:text-[1.0625rem]">
                {brand.name}
              </span>
            </a>

            {/* Links centrais no desktop */}
            <ul className="hidden items-center gap-1 lg:flex">
              {navigation.items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-control px-4 text-[0.9375rem] transition-colors duration-150 ${
                        isActive
                          ? "border border-filete-forte bg-papel-degrau font-semibold text-azul-eagle"
                          : "border border-transparent font-medium text-tinta-secundaria hover:bg-papel hover:text-tinta"
                      }`}
                    >
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-control bg-vermelho-estrela"
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Ação primária à direita no desktop */}
            <div className="hidden lg:block">
              <a
                href={contact.whatsapp.menuHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-control border border-tinta/15 bg-vermelho-estrela px-5 text-[0.9375rem] font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{navigation.ctaLabel}</span>
              </a>
            </div>

            {/* Botão de menu no celular / tablet compacto */}
            <button
              ref={menuToggleRef}
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="painel-menu-mobile"
              aria-label={
                isMobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
              }
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-control border border-filete-forte bg-papel px-3.5 text-sm font-semibold text-tinta transition-colors duration-150 hover:bg-papel-degrau lg:hidden"
            >
              <span>{isMobileMenuOpen ? "Fechar" : "Menu"}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Painel simples mobile */}
        {isMobileMenuOpen ? (
          <div
            id="painel-menu-mobile"
            className="mt-2 rounded-surface border border-filete-forte bg-papel-degrau p-1 lg:hidden"
          >
            <div className="rounded-[calc(var(--radius-surface)-4px)] border border-filete-claro bg-branco p-3">
              <ul className="flex flex-col gap-1">
                {navigation.items.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex min-h-[48px] w-full items-center justify-between rounded-control px-4 text-base transition-colors duration-150 ${
                          isActive
                            ? "border border-filete-forte bg-papel-degrau font-semibold text-azul-eagle"
                            : "border border-transparent font-medium text-tinta hover:bg-papel"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="rounded-control bg-vermelho-estrela px-2.5 py-0.5 text-xs font-semibold text-branco">
                            Atual
                          </span>
                        ) : (
                          <span aria-hidden="true" className="text-tinta-secundaria">
                            ↓
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 border-t border-filete-claro pt-3">
                <a
                  href={contact.whatsapp.menuHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-control border border-tinta/15 bg-vermelho-estrela px-5 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{navigation.ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
