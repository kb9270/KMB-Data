import { motion } from "framer-motion";

const services = [
  "Stratégie Digitale",
  "Développement Web",
  "Réseautage & Connexions"
];

function ServiceIcon() {
  return (
    <svg className="mb-2" width={54} height={54}>
      <circle cx="27" cy="27" r="24" stroke="#2563EB" strokeWidth="6" fill="none" />
      <circle cx="12" cy="10" r="7" stroke="#38BDF8" strokeWidth="3" fill="none" />
      <circle cx="43" cy="44" r="5" stroke="#2563EB" strokeWidth="3" fill="none" />
      <line x1="12" y1="10" x2="27" y2="27" stroke="#38BDF8" strokeWidth="2" />
      <line x1="27" y1="27" x2="43" y2="44" stroke="#2563EB" strokeWidth="2" />
    </svg>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="w-full px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {services.map((service, i) => (
          <motion.div
            key={service}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="bg-blue-50 rounded-lg shadow-lg p-6 flex flex-col items-center"
            data-testid={`card-service-${i}`}
          >
            <ServiceIcon />
            <span className="font-bold text-blue-700 text-lg mb-2" data-testid={`text-service-title-${i}`}>
              {service}
            </span>
            <p className="text-blue-900 text-center" data-testid={`text-service-description-${i}`}>
              Nous connectons chaque projet à son potentiel maximum.
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
