import { motion } from "framer-motion";
import { useState } from "react";

const stars = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: 10 + (i % 5) * 20 + Math.random() * 5,
  y: 10 + Math.floor(i / 5) * 22 + Math.random() * 5,
  size: Math.random() * 1.5 + 0.5,
  group: Math.floor(i / 5),
}));

export default function ConstellationMap() {
  const [activeGroup, setActiveGroup] = useState<number | null>(null);

  const getGroupConnections = (group: number) => {
    const groupStars = stars.filter(s => s.group === group);
    const connections: { from: typeof stars[0]; to: typeof stars[0] }[] = [];
    
    for (let i = 0; i < groupStars.length - 1; i++) {
      connections.push({ from: groupStars[i], to: groupStars[i + 1] });
    }
    
    return connections;
  };

  return (
    <div className="w-full h-80 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 rounded-xl overflow-hidden relative group">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <radialGradient id="star-gradient">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="1" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
          <filter id="constellation-glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Constellation connections */}
        {activeGroup !== null && getGroupConnections(activeGroup).map((conn, i) => (
          <motion.line
            key={`line-${i}`}
            x1={conn.from.x}
            y1={conn.from.y}
            x2={conn.to.x}
            y2={conn.to.y}
            stroke="#38BDF8"
            strokeWidth="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            exit={{ pathLength: 0, opacity: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            filter="url(#constellation-glow)"
          />
        ))}

        {/* Stars */}
        {stars.map((star) => {
          const isActive = activeGroup === star.group;
          
          return (
            <g 
              key={star.id}
              onMouseEnter={() => setActiveGroup(star.group)}
              onMouseLeave={() => setActiveGroup(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Glow effect */}
              <motion.circle
                cx={star.x}
                cy={star.y}
                r={star.size * 3}
                fill="url(#star-gradient)"
                opacity={isActive ? 0.4 : 0.2}
                animate={isActive ? {
                  scale: [1, 1.5, 1],
                } : {
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              
              {/* Star */}
              <motion.circle
                cx={star.x}
                cy={star.y}
                r={star.size}
                fill={isActive ? "#38BDF8" : "#60A5FA"}
                animate={isActive ? {
                  scale: [1, 1.3, 1],
                } : {
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                }}
                filter="url(#constellation-glow)"
              />
            </g>
          );
        })}
      </svg>
      
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan text-sm opacity-0 group-hover:opacity-100 transition-opacity text-center"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
      >
        Survolez pour révéler les constellations
      </motion.div>
    </div>
  );
}
