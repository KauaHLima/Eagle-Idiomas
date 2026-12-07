import { ClassesSection } from "@/components/sections/ClassesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FloatingPillNav } from "@/components/sections/FloatingPillNav";
import { FloatingWhatsAppButton } from "@/components/sections/FloatingWhatsAppButton";
import { GiantBrandFooter } from "@/components/sections/GiantBrandFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowToStartSection } from "@/components/sections/HowToStartSection";
import { InsideClassSection } from "@/components/sections/InsideClassSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { QuickContactSection } from "@/components/sections/QuickContactSection";
import { SchoolGallerySection } from "@/components/sections/SchoolGallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <div id="topo" className="flex min-h-[100dvh] flex-col bg-papel text-tinta">
      <FloatingPillNav />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <InsideClassSection />
        <ClassesSection />
        <SchoolGallerySection />
        <TestimonialsSection />
        <HowToStartSection />
        <LocationSection />
        <FaqSection />
        <QuickContactSection />
      </main>

      <GiantBrandFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
