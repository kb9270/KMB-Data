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
    <section id="missions" className="w-full py-20 px-4 bg-white relative overflow-hidden">
      {/* Animated connecting lines background */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-full opacity-5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
      >
        <svg className="w-full h-full" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q25,30 50,50 T100,50"
            stroke="#38BDF8"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          />
          <motion.path
            d="M0,70 Q33,50 66,70 T100,70"
            stroke="#1a2332"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.3 }}
          />
        </svg>
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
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
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 border border-gray-200 shadow-lg relative overflow-hidden group"
              data-testid={`card-mission-${i}`}
            >
              {/* Animated corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan/20 to-transparent rounded-bl-full"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 + 0.3 }}
              />
              
              {/* Animated connection dots */}
              <motion.div
                className="absolute bottom-2 right-2 flex gap-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.2 + 0.5 }}
              >
                {[0, 1, 2].map((dot) => (
                  <motion.div
                    key={dot}
                    className="w-1.5 h-1.5 bg-cyan rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: dot * 0.2
                    }}
                  />
                ))}
              </motion.div>

              <motion.div
                className="w-16 h-16 bg-cyan/10 rounded-lg flex items-center justify-center mb-6 relative"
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
