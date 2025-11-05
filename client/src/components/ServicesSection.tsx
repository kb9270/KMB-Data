import { motion, useMotionValue, useTransform } from "framer-motion";
import { Globe, Code2, Network } from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Globe,
    title: "Stratégie Digitale",
    description: "Définissez une feuille de route claire pour votre transformation digitale.",
    features: ["Audit digital", "Roadmap stratégique", "Analyse concurrentielle"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code2,
    title: "Développement Web",
    description: "Des applications web robustes et évolutives qui répondent à vos besoins.",
    features: ["Applications sur mesure", "Sites responsives", "Architecture moderne"],
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: Network,
    title: "Réseautage & Connexions",
    description: "Créons des liens entre vos systèmes, équipes et partenaires.",
    features: ["Intégrations API", "Systèmes connectés", "Automatisation"],
    color: "from-teal-500 to-blue-500",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group perspective-1000"
      data-testid={`card-service-${index}`}
    >
      <motion.div
        className="relative bg-white rounded-xl p-8 shadow-2xl h-full border border-gray-200 overflow-hidden"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Animated gradient background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0`}
          animate={isHovered ? { opacity: 0.05 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Animated particles on hover */}
        {isHovered && (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-cyan rounded-full"
                initial={{
                  x: "50%",
                  y: "50%",
                  opacity: 0,
                }}
                animate={{
                  x: `${50 + Math.cos(i * Math.PI / 4) * 150}%`,
                  y: `${50 + Math.sin(i * Math.PI / 4) * 150}%`,
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </>
        )}

        <motion.div
          className="relative z-10"
          style={{ transform: "translateZ(50px)" }}
        >
          <motion.div
            className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
            animate={isHovered ? { 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1.1, 1]
            } : {}}
            transition={{ duration: 0.6 }}
          >
            <service.icon className="w-10 h-10 text-white" />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-cyan transition-colors" data-testid={`text-service-title-${index}`}>
            {service.title}
          </h3>
          
          <p className="text-gray-600 mb-6" data-testid={`text-service-description-${index}`}>
            {service.description}
          </p>
          
          <ul className="space-y-3">
            {service.features.map((feature, j) => (
              <motion.li
                key={j}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + j * 0.1 }}
                className="flex items-center text-gray-700"
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan to-cyan-light flex items-center justify-center mr-3 flex-shrink-0"
                  whileHover={{ scale: 1.2, rotate: 90 }}
                >
                  <span className="text-white text-xs">✓</span>
                </motion.div>
                {feature}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Corner decoration */}
        <motion.div
          className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-cyan/20 to-transparent"
          animate={isHovered ? { 
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Animated background */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(56, 189, 248, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.3) 0%, transparent 50%)`,
          backgroundSize: '200% 200%',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-navy-900 mb-4"
            whileInView={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Nos services
          </motion.h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions complètes pour propulser votre succès digital
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
