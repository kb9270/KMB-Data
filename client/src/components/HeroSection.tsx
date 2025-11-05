import { motion } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";
import NetworkBackground from "./NetworkBackground";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      <NetworkBackground />
      
      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <AnimatedLogo size={180} showText={true} animate={true} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-navy-900 mb-6 text-center"
          data-testid="text-hero-title"
        >
          Connectons les{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-cyan-light">
            idées
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-700 mb-8 text-center max-w-3xl"
          data-testid="text-hero-tagline"
        >
          Nous créons des liens entre les équipes, les technologies et les visions pour
          transformer vos projets en succès digitaux.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            onClick={scrollToContact}
            className="px-8 py-4 bg-cyan hover:bg-cyan-light text-white font-bold rounded-lg text-lg shadow-lg shadow-cyan/30 transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(56, 189, 248, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-hero-cta"
          >
            Démarrer un projet
          </motion.button>
          <motion.button
            onClick={() => {
              const element = document.getElementById('services');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-navy-900 font-bold rounded-lg text-lg border-2 border-navy-900 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-hero-secondary"
          >
            Découvrir nos services
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-gray-400"
          >
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
