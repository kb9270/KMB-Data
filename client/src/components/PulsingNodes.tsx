import { motion } from "framer-motion";

export default function PulsingNodes() {
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: 10 + (i % 4) * 25 + Math.random() * 5,
    y: 15 + Math.floor(i / 4) * 30 + Math.random() * 5,
    delay: i * 0.2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <radialGradient id="pulse-gradient">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {nodes.map((node) => (
          <g key={node.id}>
            {/* Pulsing ring */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="2"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="0.2"
              initial={{ r: 0, opacity: 0 }}
              animate={{
                r: [0, 4, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: node.delay,
                ease: "easeOut"
              }}
            />
            {/* Center dot */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="0.3"
              fill="#38BDF8"
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: node.delay,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
