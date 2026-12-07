import Image from "next/image";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/content/site";

export function GiantBrandFooter() {
  const { brand, contact, footerSection, privacyAndLgpd } = siteContent;
  const currentYear = 2026;

  return (
    <footer className="surface-dark relative overflow-hidden border-t border-filete-escuro bg-tinta text-branco">
      {/* Repetição única da diagonal da estrela em escala estrutural no fechamento da página */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 360"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Haste diagonal ascendente da estrela em Azul Eagle */}
          <polygon
            points="760,360 1030,18 1168,184 1024,360"
            fill="var(--color-azul-eagle)"
            fillOpacity="0.42"
          />
          {/* Ponta lateral direita da estrela em Vermelho Estrela separada por canal em Tinta */}
          <polygon
            points="1116,112 1440,112 1440,192 1172,248"
            fill="var(--color-vermelho-estrela)"
            fillOpacity="0.28"
          />
          <line
            x1="1062"
            y1="52"
            x2="1192"
            y2="256"
            stroke="var(--color-tinta)"
            strokeWidth="12"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-20 lg:px-8 lg:pt-20">
        <h2 className="sr-only">Rodapé institucional da {brand.name}</h2>

        {/* Bloco informativo superior: identidade, navegação, endereço e canais */}
        <div className="grid grid-cols-1 gap-10 border-b border-filete-escuro pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Identidade */}
          <div className="space-y-4 lg:col-span-4">
            <a
              href="#topo"
              className="inline-flex min-h-[44px] items-center gap-3 rounded-control pr-3 text-branco"
            >
              <Image
                src={brand.assets.symbolSrc}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-control border border-filete-claro bg-branco object-contain p-0.5"
              />
              <span className="font-heading text-xl font-bold tracking-tight text-branco">
                {brand.name}
              </span>
            </a>

            <p className="max-w-[38ch] text-sm leading-relaxed text-[#D5DAF0]">
              {footerSection.summary}
            </p>
          </div>

          {/* Navegação interna */}
          <div className="space-y-3 lg:col-span-4">
            <h3 className="type-eyebrow text-[#D5DAF0]">{footerSection.navigationHeading}</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
              {footerSection.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#E4E8F7] transition-colors duration-150 hover:text-branco hover:underline hover:underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Endereço e canais oficiais */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2">
              <h3 className="type-eyebrow text-[#D5DAF0]">{footerSection.locationHeading}</h3>
              <address className="not-italic text-sm leading-relaxed text-[#E4E8F7]">
                {contact.address.street}
                <br />
                {contact.address.city}-{contact.address.state} · CEP {contact.address.postalCode}
              </address>
            </div>

            <div className="space-y-2">
              <h3 className="type-eyebrow text-[#D5DAF0]">{footerSection.contactHeading}</h3>
              <div className="flex flex-col items-start gap-1">
                <a
                  href={contact.whatsapp.footerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-branco underline decoration-branco/40 underline-offset-4 hover:decoration-vermelho-estrela"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: {contact.whatsapp.display}</span>
                </a>

                <a
                  href={contact.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-branco underline decoration-branco/40 underline-offset-4 hover:decoration-vermelho-estrela"
                >
                  <span>Instagram: {contact.instagram.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Marca gigante ocupando 100% da largura útil do container sem gerar rolagem horizontal */}
        <div className="border-b border-filete-escuro py-6 sm:py-8">
          <svg
            viewBox="0 0 1200 148"
            aria-hidden="true"
            className="block h-auto w-full select-none overflow-visible"
          >
            <text
              x="600"
              y="122"
              textAnchor="middle"
              textLength="1188"
              lengthAdjust="spacingAndGlyphs"
              fill="var(--color-branco)"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "138px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              {footerSection.giantWordmark}
            </text>
          </svg>
        </div>

        {/* Faixa legal e transparência LGPD */}
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#D5DAF0] sm:flex-row sm:items-center">
          <p>{privacyAndLgpd.zeroCookiesStatement}</p>
          <p className="shrink-0">
            © {currentYear} {brand.name} · Londrina-PR
          </p>
        </div>
      </div>
    </footer>
  );
}
