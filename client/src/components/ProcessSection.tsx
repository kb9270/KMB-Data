import { motion } from "framer-motion";
import { Network, Code, Rocket, Users } from "lucide-react";

const steps = [
  {
    icon: Users,
    title: "Découverte",
    description: "Nous écoutons vos besoins et analysons vos objectifs pour créer une stratégie sur mesure.",
  },
  {
    icon: Network,
    title: "Connexion",
    description: "Nous identifions les liens clés entre vos ressources, équipes et technologies.",
  },
  {
    icon: Code,
    title: "Développement",
    description: "Nous construisons des solutions robustes et évolutives adaptées à votre vision.",
  },
  {
    icon: Rocket,
    title: "Lancement",
    description: "Nous déployons et optimisons votre projet pour assurer son succès continu.",
  },
];

export default function ProcessSection() {
  return (
    <section className="w-full py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Notre processus
          </h2>
          <p className="text-xl text-gray-600">
            De l'idée à la réalisation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative"
              data-testid={`process-step-${i}`}
            >
              <div className="bg-white rounded-xl p-6 shadow-lg h-full hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className="w-14 h-14 bg-cyan/10 rounded-lg flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <step.icon className="w-7 h-7 text-cyan" />
                  </motion.div>
                  <span className="text-4xl font-bold text-cyan/20">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-cyan/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
