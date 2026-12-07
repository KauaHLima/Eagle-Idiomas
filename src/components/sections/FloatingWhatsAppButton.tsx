import { siteContent } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsAppButton() {
  const { contact, navigation } = siteContent;

  return (
    <div className="fixed bottom-4 right-4 z-40 rounded-control border border-filete-forte bg-branco p-1 sm:bottom-6 sm:right-6">
      <a
        href={contact.whatsapp.floatingHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={navigation.floatingWhatsappAriaLabel}
        className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2.5 rounded-control border border-tinta/15 bg-azul-eagle px-4 text-sm font-semibold text-branco transition-colors duration-150 hover:bg-vermelho-estrela sm:px-5"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>{navigation.floatingWhatsappVisibleLabel}</span>
      </a>
    </div>
  );
}
