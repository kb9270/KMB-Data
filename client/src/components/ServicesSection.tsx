import { motion } from "framer-motion";
import { Globe, Code2, Network } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Stratégie Digitale",
    description: "Définissez une feuille de route claire pour votre transformation digitale.",
    features: ["Audit digital", "Roadmap stratégique", "Analyse concurrentielle"],
  },
  {
    icon: Code2,
    title: "Développement Web",
    description: "Des applications web robustes et évolutives qui répondent à vos besoins.",
    features: ["Applications sur mesure", "Sites responsives", "Architecture moderne"],
  },
  {
    icon: Network,
    title: "Réseautage & Connexions",
    description: "Créons des liens entre vos systèmes, équipes et partenaires.",
    features: ["Intégrations API", "Systèmes connectés", "Automatisation"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Nos services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions complètes pour propulser votre succès digital
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group"
              data-testid={`card-service-${i}`}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-xl p-8 shadow-lg h-full border border-gray-200 hover:border-cyan transition-all"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-cyan to-cyan-light rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-cyan/30"
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-cyan transition-colors" data-testid={`text-service-title-${i}`}>
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6" data-testid={`text-service-description-${i}`}>
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + j * 0.1 }}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-cyan rounded-full mr-3" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
