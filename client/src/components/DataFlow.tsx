import { motion } from "framer-motion";
import { useState } from "react";

const dataPaths = [
  { id: 1, path: "M10,30 Q30,10 50,30 T90,30", delay: 0 },
  { id: 2, path: "M10,50 Q30,35 50,50 T90,50", delay: 0.5 },
  { id: 3, path: "M10,70 Q30,60 50,70 T90,70", delay: 1 },
];

export default function DataFlow() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div 
      className="w-full h-80 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-xl overflow-hidden relative group cursor-pointer"
      onClick={() => setIsPaused(!isPaused)}
    >
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="data-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </linearGradient>
          <filter id="data-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {dataPaths.map((pathData) => (
          <g key={pathData.id}>
            {/* Background path */}
            <path
              d={pathData.path}
              stroke="#38BDF8"
              strokeWidth="0.3"
              fill="none"
              opacity="0.2"
            />
            
            {/* Animated data packet */}
            <motion.circle
              r="1.5"
              fill="url(#data-gradient)"
              filter="url(#data-glow)"
              animate={!isPaused ? {
                offsetDistance: ["0%", "100%"],
              } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: pathData.delay,
                ease: "linear",
              }}
              style={{
                offsetPath: `path('${pathData.path}')`,
              }}
            />
            
            {/* Trail effect */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.circle
                key={i}
                r="1"
                fill="#38BDF8"
                opacity={0.3 - i * 0.1}
                animate={!isPaused ? {
                  offsetDistance: ["0%", "100%"],
                } : {}}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: pathData.delay - i * 0.15,
                  ease: "linear",
                }}
                style={{
                  offsetPath: `path('${pathData.path}')`,
                }}
              />
            ))}
          </g>
        ))}

        {/* Node endpoints */}
        {[10, 50, 90].map((x) => [30, 50, 70].map((y, i) => (
          <motion.circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="2"
            fill="#38BDF8"
            animate={!isPaused ? {
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        )))}
      </svg>
      
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan text-sm opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
      >
        {isPaused ? "Cliquez pour reprendre" : "Flux de données en temps réel"}
      </motion.div>
    </div>
  );
}
