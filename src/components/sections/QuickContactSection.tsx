"use client";

import { type FormEvent, useRef, useState } from "react";
import { z } from "zod";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const { quickContactSection, contact } = siteContent;
const { fields, validationMessages } = quickContactSection;

const allowedAgeRanges: readonly string[] = fields.ageRange.options;
const allowedLanguages: readonly string[] = fields.language.options.map((opt) => opt.value);
const allowedFormats: readonly string[] = fields.format.options;

const quickContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, validationMessages.nameRequired)
    .min(2, validationMessages.nameMin)
    .max(80, validationMessages.nameMax),
  ageRange: z
    .string()
    .trim()
    .min(1, validationMessages.ageRangeRequired)
    .refine((val) => allowedAgeRanges.includes(val), validationMessages.ageRangeRequired),
  language: z
    .string()
    .trim()
    .min(1, validationMessages.languageRequired)
    .refine((val) => allowedLanguages.includes(val), validationMessages.languageRequired),
  format: z
    .string()
    .trim()
    .min(1, validationMessages.formatRequired)
    .refine((val) => allowedFormats.includes(val), validationMessages.formatRequired),
});

type QuickContactField = "name" | "ageRange" | "language" | "format";
type FieldErrors = Partial<Record<QuickContactField, string>>;
type FormLifecycleStatus = "empty" | "filling" | "error" | "success";

const FIELD_ORDER: readonly QuickContactField[] = [
  "name",
  "ageRange",
  "language",
  "format",
];

function composeQuickMessage(values: {
  readonly name: string;
  readonly ageRange: string;
  readonly language: string;
  readonly format: string;
}): string {
  const languageEntry = fields.language.options.find((opt) => opt.value === values.language);
  const languageText = languageEntry ? languageEntry.messageText : values.language;

  return `Olá! Meu nome é ${values.name.trim()}. Tenho interesse em aulas de ${languageText}, faixa ${values.ageRange}, no formato ${values.format}.`;
}

export function QuickContactSection() {
  const [name, setName] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [language, setLanguage] = useState("");
  const [format, setFormat] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormLifecycleStatus>("empty");
  const [submittedResult, setSubmittedResult] = useState<{
    readonly url: string;
    readonly message: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const ageRangeRef = useRef<HTMLSelectElement>(null);
  const languageRef = useRef<HTMLSelectElement>(null);
  const formatRef = useRef<HTMLSelectElement>(null);

  const focusField = (field: QuickContactField) => {
    switch (field) {
      case "name":
        nameRef.current?.focus();
        break;
      case "ageRange":
        ageRangeRef.current?.focus();
        break;
      case "language":
        languageRef.current?.focus();
        break;
      case "format":
        formatRef.current?.focus();
        break;
    }
  };

  const syncIdleStatus = (nextValues: {
    readonly name: string;
    readonly ageRange: string;
    readonly language: string;
    readonly format: string;
  }) => {
    const isCompletelyEmpty =
      nextValues.name.trim() === "" &&
      nextValues.ageRange === "" &&
      nextValues.language === "" &&
      nextValues.format === "";

    setStatus((prev) => {
      if (prev === "error") {
        return "error";
      }
      return isCompletelyEmpty ? "empty" : "filling";
    });
  };

  const clearFieldError = (field: QuickContactField) => {
    if (!errors[field]) {
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      if (Object.keys(next).length === 0) {
        setStatus("filling");
      }
      return next;
    });
  };

  const resetFormToEmpty = () => {
    setName("");
    setAgeRange("");
    setLanguage("");
    setFormat("");
    setErrors({});
    setSubmittedResult(null);
    setStatus("empty");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = quickContactSchema.safeParse({
      name,
      ageRange,
      language,
      format,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as QuickContactField | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }

      setErrors(nextErrors);
      setStatus("error");

      const firstInvalidField = FIELD_ORDER.find((field) => Boolean(nextErrors[field]));
      if (firstInvalidField) {
        focusField(firstInvalidField);
      }
      return;
    }

    const message = composeQuickMessage(parsed.data);
    const url = buildWhatsAppUrl(contact.whatsapp.baseHref, message);

    setErrors({});
    setSubmittedResult({ url, message });
    setStatus("success");

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isSpanishSelected = language === "espanhol";
  const hasAnyInput =
    name.trim().length > 0 || ageRange !== "" || language !== "" || format !== "";

  return (
    <section
      id="contato-rapido"
      aria-labelledby="contato-rapido-heading"
      className="bg-papel py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-surface border border-filete-forte bg-papel-degrau p-1.5">
          <div className="grid grid-cols-1 gap-8 rounded-[calc(var(--radius-surface)-6px)] border border-filete-claro bg-branco p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            {/* Coluna esquerda: contexto e transparência */}
            <div className="space-y-5 lg:col-span-5">
              <p className="type-eyebrow text-azul-eagle">{quickContactSection.eyebrow}</p>
              <h2 id="contato-rapido-heading" className="type-h1 text-balance text-tinta">
                {quickContactSection.heading}
              </h2>
              <p className="text-base text-tinta-secundaria">{quickContactSection.intro}</p>

              {/* Indicador explícito de estado vazio quando nenhum campo foi preenchido */}
              {status === "empty" ? (
                <p className="inline-block rounded-control border border-filete-claro bg-papel px-3.5 py-1.5 text-xs font-medium text-tinta-secundaria">
                  {quickContactSection.states.emptyBadge}
                </p>
              ) : null}

              {isSpanishSelected ? (
                <p className="inline-block rounded-control bg-dourado-espanhol px-3.5 py-1.5 text-xs font-semibold text-tinta">
                  Espanhol selecionado · disponibilidade confirmada no atendimento
                </p>
              ) : null}
            </div>

            {/* Coluna direita: formulário client-side com Zod ou estado de sucesso */}
            <div className="lg:col-span-7">
              {status === "success" && submittedResult ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 rounded-surface border border-filete-forte bg-papel p-6 sm:p-8"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-2 rounded-control border border-filete-forte bg-branco px-3 py-1 text-xs font-semibold text-azul-eagle">
                      <span aria-hidden="true" className="h-2 w-2 rounded-control bg-azul-eagle" />
                      <span>Pronto para enviar</span>
                    </span>
                    <h3 className="type-h2 text-tinta">
                      {quickContactSection.states.successTitle}
                    </h3>
                    <p className="text-sm text-tinta-secundaria sm:text-base">
                      {quickContactSection.states.successDescription}
                    </p>
                  </div>

                  <p className="rounded-surface border border-filete-claro bg-branco p-4 text-sm text-tinta">
                    “{submittedResult.message}”
                  </p>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={submittedResult.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>{quickContactSection.states.reopenWhatsappLabel}</span>
                    </a>

                    <button
                      type="button"
                      onClick={resetFormToEmpty}
                      className="inline-flex min-h-[50px] w-full items-center justify-center rounded-control border border-filete-forte bg-branco px-5 text-sm font-semibold text-azul-eagle transition-colors duration-150 hover:bg-papel-degrau sm:w-auto"
                    >
                      {quickContactSection.states.editOrNewLabel}
                    </button>
                  </div>

                  <p className="text-xs text-tinta-secundaria">
                    {quickContactSection.privacyNotice}
                  </p>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  {status === "error" ? (
                    <div
                      role="alert"
                      className="rounded-surface border border-vermelho-estrela bg-vermelho-estrela/8 px-4 py-3 text-sm font-medium text-tinta"
                    >
                      {validationMessages.formSummaryError}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Campo 1: Nome */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="contato-nome"
                        className="block text-sm font-semibold text-tinta"
                      >
                        {fields.name.label}
                      </label>
                      <input
                        ref={nameRef}
                        id="contato-nome"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        placeholder={fields.name.placeholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "erro-contato-nome" : undefined}
                        onChange={(event) => {
                          const nextVal = event.target.value;
                          setName(nextVal);
                          clearFieldError("name");
                          syncIdleStatus({ name: nextVal, ageRange, language, format });
                        }}
                        className={`min-h-[48px] w-full rounded-surface border bg-papel px-4 text-base text-tinta placeholder:text-tinta-secundaria/70 ${
                          errors.name ? "border-vermelho-estrela" : "border-filete-forte"
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id="erro-contato-nome"
                          role="alert"
                          className="text-xs font-semibold text-vermelho-estrela"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    {/* Campo 2: Idade ou faixa */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contato-faixa"
                        className="block text-sm font-semibold text-tinta"
                      >
                        {fields.ageRange.label}
                      </label>
                      <select
                        ref={ageRangeRef}
                        id="contato-faixa"
                        name="ageRange"
                        value={ageRange}
                        aria-invalid={Boolean(errors.ageRange)}
                        aria-describedby={errors.ageRange ? "erro-contato-faixa" : undefined}
                        onChange={(event) => {
                          const nextVal = event.target.value;
                          setAgeRange(nextVal);
                          clearFieldError("ageRange");
                          syncIdleStatus({ name, ageRange: nextVal, language, format });
                        }}
                        className={`min-h-[48px] w-full rounded-surface border bg-papel px-4 text-base text-tinta ${
                          errors.ageRange ? "border-vermelho-estrela" : "border-filete-forte"
                        }`}
                      >
                        <option value="">{fields.ageRange.placeholder}</option>
                        {fields.ageRange.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.ageRange ? (
                        <p
                          id="erro-contato-faixa"
                          role="alert"
                          className="text-xs font-semibold text-vermelho-estrela"
                        >
                          {errors.ageRange}
                        </p>
                      ) : null}
                    </div>

                    {/* Campo 3: Idioma de interesse */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contato-idioma"
                        className="block text-sm font-semibold text-tinta"
                      >
                        {fields.language.label}
                      </label>
                      <select
                        ref={languageRef}
                        id="contato-idioma"
                        name="language"
                        value={language}
                        aria-invalid={Boolean(errors.language)}
                        aria-describedby={errors.language ? "erro-contato-idioma" : undefined}
                        onChange={(event) => {
                          const nextVal = event.target.value;
                          setLanguage(nextVal);
                          clearFieldError("language");
                          syncIdleStatus({ name, ageRange, language: nextVal, format });
                        }}
                        className={`min-h-[48px] w-full rounded-surface border bg-papel px-4 text-base text-tinta ${
                          errors.language ? "border-vermelho-estrela" : "border-filete-forte"
                        }`}
                      >
                        <option value="">{fields.language.placeholder}</option>
                        {fields.language.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.language ? (
                        <p
                          id="erro-contato-idioma"
                          role="alert"
                          className="text-xs font-semibold text-vermelho-estrela"
                        >
                          {errors.language}
                        </p>
                      ) : null}
                    </div>

                    {/* Campo 4: Formato preferido */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="contato-formato"
                        className="block text-sm font-semibold text-tinta"
                      >
                        {fields.format.label}
                      </label>
                      <select
                        ref={formatRef}
                        id="contato-formato"
                        name="format"
                        value={format}
                        aria-invalid={Boolean(errors.format)}
                        aria-describedby={errors.format ? "erro-contato-formato" : undefined}
                        onChange={(event) => {
                          const nextVal = event.target.value;
                          setFormat(nextVal);
                          clearFieldError("format");
                          syncIdleStatus({ name, ageRange, language, format: nextVal });
                        }}
                        className={`min-h-[48px] w-full rounded-surface border bg-papel px-4 text-base text-tinta ${
                          errors.format ? "border-vermelho-estrela" : "border-filete-forte"
                        }`}
                      >
                        <option value="">{fields.format.placeholder}</option>
                        {fields.format.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.format ? (
                        <p
                          id="erro-contato-formato"
                          role="alert"
                          className="text-xs font-semibold text-vermelho-estrela"
                        >
                          {errors.format}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-filete-claro pt-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        aria-describedby="aviso-lgpd-contato-rapido"
                        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
                      >
                        <WhatsAppIcon className="h-5 w-5 shrink-0" />
                        <span>{quickContactSection.states.submitLabel}</span>
                      </button>

                      {hasAnyInput ? (
                        <button
                          type="button"
                          onClick={resetFormToEmpty}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-control px-3 text-sm font-semibold text-azul-eagle underline decoration-azul-eagle/40 underline-offset-4 hover:text-vermelho-estrela"
                        >
                          {quickContactSection.states.clearLabel}
                        </button>
                      ) : null}
                    </div>

                    <p id="aviso-lgpd-contato-rapido" className="text-xs text-tinta-secundaria">
                      {quickContactSection.privacyNotice}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
