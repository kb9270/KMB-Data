import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import ProcessSection from "@/components/ProcessSection";
import InteractiveNodes from "@/components/InteractiveNodes";
import MorphingNetwork from "@/components/MorphingNetwork";
import DataFlow from "@/components/DataFlow";
import ConstellationMap from "@/components/ConstellationMap";
import WaveConnection from "@/components/WaveConnection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";
import { motion } from "framer-motion";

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
        
        {/* Interactive visualizations section */}
        <section className="w-full py-20 px-4 bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Visualisations interactives
              </h2>
              <p className="text-xl text-cyan-light">
                Explorez nos technologies de connexion en temps réel
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Connexions intelligentes</h3>
                <InteractiveNodes />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Réseau morphing</h3>
                <MorphingNetwork />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Flux de données</h3>
                <DataFlow />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Carte constellation</h3>
                <ConstellationMap />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Propagation d'ondes</h3>
              <WaveConnection />
            </motion.div>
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
