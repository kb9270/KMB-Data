import { motion } from "framer-motion";
import { Target, Zap, Heart } from "lucide-react";

const missions = [
  {
    icon: Target,
    title: "Vision claire",
    description: "Transformer les idées complexes en solutions digitales simples et efficaces.",
  },
  {
    icon: Zap,
    title: "Innovation continue",
    description: "Adopter les dernières technologies pour créer des expériences exceptionnelles.",
  },
  {
    icon: Heart,
    title: "Relations durables",
    description: "Construire des partenariats solides basés sur la confiance et la transparence.",
  },
];

export default function MissionSection() {
  return (
    <section id="missions" className="w-full py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4" data-testid="text-mission-title">
            Notre mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-mission-description">
            Créer des réseaux puissants et innovants qui favorisent les liens humains et digitaux.
            Chaque connexion est une opportunité de transformer votre vision en réalité.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missions.map((mission, i) => (
            <motion.div
              key={mission.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 border border-gray-200 shadow-lg"
              data-testid={`card-mission-${i}`}
            >
              <motion.div
                className="w-16 h-16 bg-cyan/10 rounded-lg flex items-center justify-center mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <mission.icon className="w-8 h-8 text-cyan" />
              </motion.div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">{mission.title}</h3>
              <p className="text-gray-600">{mission.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
