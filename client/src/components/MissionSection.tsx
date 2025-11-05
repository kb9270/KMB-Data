import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <section id="missions" className="w-full mt-12 px-4 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-xl shadow-lg p-8 mb-12"
        data-testid="card-mission"
      >
        <h2 className="text-3xl font-bold text-blue-800 mb-2" data-testid="text-mission-title">
          Notre mission
        </h2>
        <p className="text-blue-900 text-lg" data-testid="text-mission-description">
          Créer des réseaux puissants et innovants favorisant les liens humains et digitaux.
        </p>
      </motion.div>
    </section>
  );
}
