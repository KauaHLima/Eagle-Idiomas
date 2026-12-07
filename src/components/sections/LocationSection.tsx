import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";

export function LocationSection() {
  const { contact, locationSection } = siteContent;

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="border-b border-filete-claro bg-papel py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda: endereço fixo, horários [CONFIRMAR] e ações diretas */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <p className="type-eyebrow text-azul-eagle">{locationSection.eyebrow}</p>
              <h2 id="localizacao-heading" className="type-h1 text-balance text-tinta">
                {locationSection.heading}
              </h2>
            </div>

            <dl className="divide-y divide-filete-claro border-y border-filete-claro">
              <div className="space-y-1 py-4">
                <dt className="type-eyebrow text-tinta-secundaria">Endereço</dt>
                <dd className="text-base font-semibold text-tinta">
                  <address className="not-italic">
                    {contact.address.street} · {locationSection.cityStateLabel}
                  </address>
                </dd>
                <dd className="font-mono text-xs text-tinta-secundaria">
                  {locationSection.postalCodeLabel}
                </dd>
              </div>

              <div className="space-y-1.5 py-4">
                <div className="flex items-center gap-2">
                  <dt className="type-eyebrow text-tinta-secundaria">Horários de atendimento</dt>
                  {locationSection.openingHours.needsConfirmation ? (
                    <span className="rounded-control border border-filete-forte bg-papel-degrau px-2.5 py-0.5 text-[11px] font-semibold text-azul-eagle">
                      [CONFIRMAR]
                    </span>
                  ) : null}
                </div>
                <dd className="text-sm text-tinta-secundaria">
                  {locationSection.openingHours.value}
                </dd>
              </div>

              <div className="space-y-1.5 py-4">
                <div className="flex items-center gap-2">
                  <dt className="type-eyebrow text-tinta-secundaria">Acesso e referência</dt>
                  {locationSection.referenceAndAccess.needsConfirmation ? (
                    <span className="rounded-control border border-filete-forte bg-papel-degrau px-2.5 py-0.5 text-[11px] font-semibold text-azul-eagle">
                      [CONFIRMAR]
                    </span>
                  ) : null}
                </div>
                <dd className="text-sm text-tinta-secundaria">
                  {locationSection.referenceAndAccess.value}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={locationSection.mapsSearchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-control border border-filete-forte border-b-2 bg-branco px-6 text-base font-semibold text-azul-eagle transition-colors duration-150 hover:bg-papel-degrau sm:w-auto"
              >
                <span>{locationSection.mapsButtonLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={locationSection.whatsappLocationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-vermelho-estrela px-6 text-base font-semibold text-branco transition-colors duration-150 hover:bg-azul-eagle sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{locationSection.whatsappButtonLabel}</span>
              </a>
            </div>
          </div>

          {/* Coluna direita: quadro cartográfico estático (zero iframe / zero scripts de terceiros) */}
          <div className="lg:col-span-6">
            <div className="rounded-surface border border-filete-forte bg-papel-degrau p-1.5">
              <div className="overflow-hidden rounded-[calc(var(--radius-surface)-6px)] border border-filete-claro bg-branco">
                <a
                  href={locationSection.mapsSearchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${locationSection.fullAddress} no Google Maps em nova aba`}
                  className="group relative block aspect-[16/11] w-full overflow-hidden bg-papel"
                >
                  <svg
                    viewBox="0 0 640 440"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                    className="h-full w-full"
                  >
                    <rect width="640" height="440" fill="var(--color-papel)" />

                    {/* Malha viária esquemática estática */}
                    <g stroke="var(--color-papel-degrau)" strokeWidth="18">
                      <line x1="0" y1="108" x2="640" y2="108" />
                      <line x1="0" y1="336" x2="640" y2="336" />
                      <line x1="148" y1="0" x2="148" y2="440" />
                      <line x1="488" y1="0" x2="488" y2="440" />
                    </g>

                    {/* Eixo principal representando a Avenida Santos Dumont */}
                    <line
                      x1="-20"
                      y1="306"
                      x2="660"
                      y2="142"
                      stroke="var(--color-azul-eagle)"
                      strokeOpacity="0.18"
                      strokeWidth="34"
                    />
                    <line
                      x1="-20"
                      y1="306"
                      x2="660"
                      y2="142"
                      stroke="var(--color-azul-eagle)"
                      strokeWidth="2.5"
                    />

                    {/* Marcador do número 351 */}
                    <circle cx="332" cy="221" r="24" fill="var(--color-vermelho-estrela)" fillOpacity="0.18" />
                    <circle
                      cx="332"
                      cy="221"
                      r="10"
                      fill="var(--color-vermelho-estrela)"
                      stroke="var(--color-branco)"
                      strokeWidth="3"
                    />
                  </svg>

                  {/* Etiqueta flutuante do endereço no quadro */}
                  <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:left-5 sm:right-5 sm:top-5">
                    <span className="rounded-control border border-filete-forte bg-branco px-3.5 py-1.5 font-mono text-xs font-medium text-tinta">
                      {locationSection.postalCodeLabel} · {locationSection.cityStateLabel}
                    </span>

                    <span className="rounded-control border border-tinta/15 bg-azul-eagle px-3.5 py-1.5 text-xs font-semibold text-branco transition-colors duration-150 group-hover:bg-vermelho-estrela">
                      Ver rota no Google Maps ↗
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-surface border border-filete-forte bg-branco/95 p-4 sm:bottom-5 sm:left-5 sm:right-5">
                    <p className="font-heading text-base font-bold text-tinta sm:text-lg">
                      {contact.address.street}
                    </p>
                    <p className="text-xs text-tinta-secundaria sm:text-sm">
                      Eagle Idiomas · Londrina, Paraná
                    </p>
                  </div>
                </a>

                <p className="border-t border-filete-claro bg-branco px-4 py-3 text-xs leading-relaxed text-tinta-secundaria sm:px-5">
                  {locationSection.privacyMapNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
