import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import ProcessSection from "@/components/ProcessSection";
import InteractiveNodes from "@/components/InteractiveNodes";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";

export default function Home() {
  return (
    <div className="min-h-screen">
      <MouseFollower />
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
        <ServicesSection />
        <StatsSection />
        
        {/* Interactive demo section */}
        <section className="w-full py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Connexions intelligentes
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Découvrez comment nous créons des liens dynamiques entre vos systèmes
            </p>
            <InteractiveNodes />
          </div>
        </section>
        
        <ProcessSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
