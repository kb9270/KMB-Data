import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="flex flex-col items-center mt-12 mb-12"
      >
        <h1 
          className="text-5xl md:text-7xl font-bold text-blue-800 mb-6 tracking-tight text-center"
          data-testid="text-hero-title"
        >
          KMB Nexus
        </h1>
        <motion.p
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-xl md:text-2xl text-blue-900 mb-8 w-full max-w-2xl text-center"
          data-testid="text-hero-tagline"
        >
          Nous connectons les idées, les équipes et les technologies.
        </motion.p>
      </motion.div>
    </section>
  );
}
