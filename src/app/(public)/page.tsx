import { Navbar } from "./_components/Navbar";
import { HeroSection } from "./_components/HeroSection";
import { ComoFuncionaSection } from "./_components/ComoFuncionaSection";
import { BancoSection } from "./_components/BancoSection";
import { ProgramasSection } from "./_components/ProgramasSection";
import { ConsultaSection } from "./_components/ConsultaSection";
import { MaterialesSection } from "./_components/MaterialesSection";
import { TestimoniosSection } from "./_components/TestimoniosSection";
import { CtaFinalSection } from "./_components/CtaFinalSection";
import { Footer } from "./_components/Footer";
import { WhatsAppFloat } from "./_components/WhatsAppFloat";

export const metadata = {
  title: "Academia SMARTER · Creando mentes brillantes, hoy y siempre",
  description:
    "Academia para primaria y secundaria. Clases virtuales y presenciales con seguimiento personalizado, materiales digitales y el Banco SMARTER de recompensas.",
};

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ComoFuncionaSection />
      <BancoSection />
      <ProgramasSection />
      <ConsultaSection />
      <MaterialesSection />
      <TestimoniosSection />
      <CtaFinalSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
