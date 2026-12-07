"use client";

import { type KeyboardEvent, useId, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  type ConfirmableField,
  type FrequencySlug,
  type LanguageSlug,
  type ModalitySlug,
  type SelectorOption,
  siteContent,
} from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PillSelectorGroupProps<T extends string> {
  readonly label: string;
  readonly options: readonly SelectorOption<T>[];
  readonly value: T | null;
  readonly allowEmptyToggle?: boolean;
  readonly highlightSpanishValue?: T;
  readonly onChange: (nextValue: T | null) => void;
}

function PillSelectorGroup<T extends string>({
  label,
  options,
  value,
  allowEmptyToggle = true,
  highlightSpanishValue,
  onChange,
}: PillSelectorGroupProps<T>) {
  const labelId = useId();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const focusableIndex = selectedIndex >= 0 ? selectedIndex : 0;

  const focusAndSelectIndex = (targetIndex: number) => {
    const targetOption = options[targetIndex];
    if (!targetOption) {
      return;
    }
    onChange(targetOption.value);
    buttonRefs.current[targetIndex]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (options.length === 0) {
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusAndSelectIndex((currentIndex + 1) % options.length);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusAndSelectIndex((currentIndex - 1 + options.length) % options.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusAndSelectIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusAndSelectIndex(options.length - 1);
    }
  };

  return (
    <div className="space-y-2.5">
      <span id={labelId} className="block text-sm font-semibold text-tinta">
        {label}
      </span>

      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option, index) => {
          const isSelected = value === option.value;
          const isSpanish = highlightSpanishValue !== undefined && option.value === highlightSpanishValue;

          let stateClasses: string;
          if (isSpanish) {
            stateClasses = isSelected
              ? "border-tinta/30 bg-dourado-espanhol font-semibold text-tinta"
              : "border-dourado-espanhol bg-branco font-medium text-tinta hover:bg-dourado-espanhol/15";
          } else {
            stateClasses = isSelected
              ? "border-azul-eagle bg-azul-eagle font-semibold text-branco"
              : "border-filete-forte bg-branco font-medium text-tinta hover:bg-papel";
          }

          return (
            <button
              key={option.value}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              tabIndex={index === focusableIndex ? 0 : -1}
              aria-pressed={isSelected}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onClick={() => {
                if (isSelected && allowEmptyToggle) {
                  onChange(null);
                } else {
                  onChange(option.value);
                }
              }}
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-control border px-4 text-[0.9375rem] transition-colors duration-150 ${stateClasses}`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-control ${
                  isSelected
                    ? isSpanish
                      ? "bg-tinta"
                      : "bg-vermelho-estrela"
                    : "border border-current opacity-50"
                }`}
              />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getConfirmedRealPrice(priceField: ConfirmableField<string | null>): string | null {
  if (priceField.needsConfirmation || priceField.value === null) {
    return null;
  }

  const trimmed = priceField.value.trim();
  if (trimmed.length === 0 || trimmed.toUpperCase().includes("[CONFIRMAR")) {
    return null;
  }

  return trimmed;
}

export function ClassesSection() {
  const { classesSection, contact } = siteContent;
  const [selectedFormat, setSelectedFormat] = useState<ModalitySlug | null>(
    classesSection.defaultSelection.format,
  );
  const [selectedFrequency, setSelectedFrequency] = useState<FrequencySlug | null>(
    classesSection.defaultSelection.frequency,
  );
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageSlug>(
    classesSection.defaultSelection.language,
  );

  const effectiveLanguage: LanguageSlug = classesSection.spanishConfirmed
    ? selectedLanguage
    : "ingles";

  const languageLabel = effectiveLanguage === "espanhol" ? "Espanhol" : "Inglês";
  const formatOption = classesSection.selectors.formats.find((f) => f.value === selectedFormat);
  const frequencyOption = classesSection.selectors.frequencies.find(
    (f) => f.value === selectedFrequency,
  );

  const activeCombination =
    selectedFormat !== null && selectedFrequency !== null
      ? classesSection.combinations.find(
          (combo) => combo.format === selectedFormat && combo.frequency === selectedFrequency,
        ) ?? null
      : null;

  const confirmedPrice = activeCombination ? getConfirmedRealPrice(activeCombination.price) : null;

  const hasAnySelection = selectedFormat !== null || selectedFrequency !== null;

  const whatsappMessage = (() => {
    if (formatOption && frequencyOption) {
      return `Olá! Vim pelo site da Eagle Idiomas e gostaria de saber sobre as aulas de ${languageLabel} no formato ${formatOption.label}, ${frequencyOption.label}.`;
    }
    if (formatOption) {
      return `Olá! Vim pelo site da Eagle Idiomas e gostaria de saber sobre as aulas de ${languageLabel} no formato ${formatOption.label}.`;
    }
    if (frequencyOption) {
      return `Olá! Vim pelo site da Eagle Idiomas e gostaria de saber sobre aulas de ${languageLabel} (${frequencyOption.label}).`;
    }
    return `Olá! Vim pelo site da Eagle Idiomas e gostaria de conhecer os formatos e horários de aulas de ${languageLabel}.`;
  })();

  const whatsappHref = buildWhatsAppUrl(contact.whatsapp.baseHref, whatsappMessage);

  return (
    <section
      id="aulas"
      aria-labelledby="aulas-heading"
      className="border-b border-filete-claro bg-papel py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda: cabeçalho, seletores em pílulas e lista simples de públicos */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="type-eyebrow text-azul-eagle">{classesSection.eyebrow}</p>
              <h2 id="aulas-heading" className="type-h1 text-balance text-tinta">
                {classesSection.heading}
              </h2>
              <p className="text-tinta-secundaria">{classesSection.intro}</p>
            </div>

            {/* Bloco de seletores em pílulas com suporte a setas do teclado */}
            <div className="step-surface-muted space-y-5 p-5 sm:p-6">
              {classesSection.spanishConfirmed ? (
                <PillSelectorGroup
                  label={classesSection.selectors.languageLabel}
                  options={classesSection.selectors.languages}
                  value={selectedLanguage}
                  allowEmptyToggle={false}
                  highlightSpanishValue="espanhol"
                  onChange={(next) => {
                    if (next !== null) {
                      setSelectedLanguage(next);
                    }
                  }}
                />
              ) : null}

              <PillSelectorGroup
                label={classesSection.selectors.formatLabel}
                options={classesSection.selectors.formats}
                value={selectedFormat}
                onChange={setSelectedFormat}
              />

              <PillSelectorGroup
                label={classesSection.selectors.frequencyLabel}
                options={classesSection.selectors.frequencies}
                value={selectedFrequency}
                onChange={setSelectedFrequency}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-filete-claro pt-3 text-xs text-tinta-secundaria">
                <span>Use as setas ← → para alternar ou clique novamente para desmarcar.</span>
                {hasAnySelection ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFormat(null);
                      setSelectedFrequency(null);
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-control px-3 font-semibold text-azul-eagle underline decoration-azul-eagle/40 underline-offset-4 hover:text-vermelho-estrela"
                  >
                    {classesSection.selectors.clearLabel}
                  </button>
                ) : null}
              </div>
            </div>

            {/* Lista simples de públicos atendidos [CONFIRMAR] (sem cards repetitivos) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="type-h3 text-tinta">{classesSection.audiences.heading}</h3>
                <span className="rounded-control border border-filete-forte bg-papel-degrau px-2.5 py-0.5 text-xs font-semibold text-azul-eagle">
                  [CONFIRMAR]
                </span>
              </div>

              <ul className="divide-y divide-filete-claro border-y border-filete-claro">
                {classesSection.audiences.items.map((audience) => (
                  <li key={audience.id} className="py-3">
                    <p className="text-sm font-semibold text-tinta">{audience.label}</p>
                    <p className="mt-0.5 text-xs text-tinta-secundaria">{audience.detail.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coluna direita: painel único grande de resultado */}
          <div className="lg:col-span-7">
            <div className="rounded-surface border border-filete-forte bg-papel-degrau p-1.5">
              <div
                aria-live="polite"
                className="overflow-hidden rounded-[calc(var(--radius-surface)-6px)] border border-filete-claro bg-branco"
              >
                {activeCombination && formatOption && frequencyOption ? (
                  <>
                    {/* Cabeçalho escuro em degrau do painel de resultado */}
                    <div className="surface-dark border-b border-filete-escuro bg-tinta px-6 py-6 text-branco sm:px-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-control px-3 py-1 text-xs font-semibold ${
                            effectiveLanguage === "espanhol"
                              ? "bg-dourado-espanhol text-tinta"
                              : "border border-filete-escuro bg-azul-eagle text-branco"
                          }`}
                        >
                          {languageLabel}
                        </span>
                        <span className="rounded-control border border-filete-escuro bg-tinta-degrau px-3 py-1 text-xs font-semibold text-branco">
                          {formatOption.label}
                        </span>
                        <span className="rounded-control border border-filete-escuro bg-tinta-degrau px-3 py-1 text-xs font-semibold text-branco">
                          {frequencyOption.label}
                        </span>
                      </div>

                      <h3 className="type-h2 mt-4 text-branco">
                        {languageLabel} {formatOption.label} · {frequencyOption.label}
                      </h3>
                    </div>

                    {/* Corpo do resumo da combinação escolhida */}
                    <div className="space-y-6 p-6 sm:p-8">
                      <div className="space-y-2">
                        <h4 className="type-eyebrow text-azul-eagle">
                          Como funcionam as aulas neste formato
                        </h4>
                        <p className="text-base text-tinta">{activeCombination.howItWorks}</p>
                        {activeCombination.operationalDetail.needsConfirmation ? (
                          <p className="rounded-surface border border-filete-claro bg-papel px-3.5 py-2.5 text-xs text-tinta-secundaria">
                            {activeCombination.operationalDetail.value}
                          </p>
                        ) : (
                          <p className="text-sm text-tinta-secundaria">
                            {activeCombination.operationalDetail.value}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 border-t border-filete-claro pt-5">
                        <h4 className="type-eyebrow text-azul-eagle">Para quem serve</h4>
                        <p className="text-base text-tinta">{activeCombination.whoItIsFor}</p>
                      </div>

                      {/* Bloco de valor condicional + CTA com mensagem pré-preenchida */}
                      <div className="space-y-4 border-t border-filete-claro pt-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                          <div>
                            <p className="type-eyebrow text-tinta-secundaria">Valores</p>
                            <p className="mt-1 font-heading text-lg font-bold text-tinta sm:text-xl">
                              {confirmedPrice ?? classesSection.priceFallbackText}
                            </p>
                          </div>

                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
                          >
                            <WhatsAppIcon className="h-5 w-5 shrink-0" />
                            <span>{classesSection.ctaLabel}</span>
                          </a>
                        </div>

                        <p className="rounded-surface border border-filete-claro bg-papel px-4 py-3 text-xs text-tinta-secundaria">
                          <span className="font-semibold text-tinta">Mensagem pronta: </span>
                          “{whatsappMessage}”
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Estado de seleção vazia ou parcial */
                  <div className="space-y-6 p-6 sm:p-10">
                    <div className="inline-flex items-center gap-2 rounded-control border border-filete-forte bg-papel-degrau px-3.5 py-1 text-xs font-semibold text-azul-eagle">
                      {hasAnySelection ? "Seleção incompleta" : "Nenhuma combinação selecionada"}
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h2 text-tinta">{classesSection.emptyState.title}</h3>
                      <p className="text-base text-tinta-secundaria">
                        {selectedFormat !== null && selectedFrequency === null
                          ? classesSection.emptyState.partialFormatOnly
                          : selectedFormat === null && selectedFrequency !== null
                            ? classesSection.emptyState.partialFrequencyOnly
                            : classesSection.emptyState.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-filete-claro pt-6 sm:flex-row sm:flex-wrap sm:items-center">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFormat(classesSection.defaultSelection.format);
                          setSelectedFrequency(classesSection.defaultSelection.frequency);
                        }}
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-control border border-filete-forte border-b-2 bg-papel px-5 text-sm font-semibold text-azul-eagle transition-colors duration-150 hover:bg-papel-degrau sm:w-auto"
                      >
                        Ver sugestão: Presencial · 2x por semana
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-control border border-tinta/15 bg-vermelho-estrela px-5 text-sm font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{classesSection.emptyState.fallbackCtaLabel}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
