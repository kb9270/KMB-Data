import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 150, suffix: "+", label: "Projets réalisés" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 50, suffix: "+", label: "Partenaires" },
  { value: 5, suffix: "ans", label: "D'expertise" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-navy-900 relative">
      <motion.div
        animate={isInView ? {
          textShadow: [
            "0 0 0px rgba(56, 189, 248, 0)",
            "0 0 20px rgba(56, 189, 248, 0.3)",
            "0 0 0px rgba(56, 189, 248, 0)"
          ]
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {count}{suffix}
      </motion.div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="w-full py-20 px-4 bg-white relative overflow-hidden">
      {/* Animated background connections */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.line
              key={i}
              x1={`${(i * 10) % 100}%`}
              y1="0%"
              x2={`${((i * 10) + 50) % 100}%`}
              y2="100%"
              stroke="#38BDF8"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: i * 0.1 }}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Des résultats qui parlent
          </h2>
          <p className="text-xl text-gray-600">
            Notre engagement envers l'excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center relative"
              data-testid={`stat-${i}`}
            >
              <motion.div
                className="absolute -inset-4 bg-gradient-to-br from-cyan/10 to-transparent rounded-lg opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-gray-600 mt-2 text-sm md:text-base">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
