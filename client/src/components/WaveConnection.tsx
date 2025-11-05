import { motion } from "framer-motion";
import { useState } from "react";

export default function WaveConnection() {
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setClickPosition({ x, y });
    
    setTimeout(() => setClickPosition(null), 2000);
  };

  const nodes = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: 10 + (i % 5) * 20,
    y: 20 + Math.floor(i / 5) * 30,
  }));

  return (
    <div 
      className="w-full h-80 bg-gradient-to-br from-emerald-950 via-teal-950 to-cyan-950 rounded-xl overflow-hidden relative group cursor-pointer"
      onClick={handleClick}
    >
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="wave-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Wave effect from click */}
        {clickPosition && (
          <>
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.circle
                key={`wave-${i}`}
                cx={clickPosition.x}
                cy={clickPosition.y}
                r="0"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="0.5"
                initial={{ r: 0, opacity: 1 }}
                animate={{ 
                  r: 50,
                  opacity: 0,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  ease: "easeOut"
                }}
                filter="url(#wave-glow)"
              />
            ))}
          </>
        )}

        {/* Nodes that react to waves */}
        {nodes.map((node) => {
          const distance = clickPosition 
            ? Math.sqrt(
                Math.pow(node.x - clickPosition.x, 2) + 
                Math.pow(node.y - clickPosition.y, 2)
              )
            : 100;
          
          const shouldAnimate = distance < 30;
          
          return (
            <motion.circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r="1.5"
              fill="#38BDF8"
              animate={shouldAnimate ? {
                scale: [1, 2, 1],
                opacity: [0.5, 1, 0.5],
              } : {}}
              transition={{
                duration: 0.6,
              }}
              filter="url(#wave-glow)"
            />
          );
        })}

        {/* Connection lines between nearby nodes */}
        {nodes.map((node, i) => 
          nodes.slice(i + 1).map((otherNode) => {
            const dx = node.x - otherNode.x;
            const dy = node.y - otherNode.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 25) {
              return (
                <line
                  key={`${node.id}-${otherNode.id}`}
                  x1={node.x}
                  y1={node.y}
                  x2={otherNode.x}
                  y2={otherNode.y}
                  stroke="#38BDF8"
                  strokeWidth="0.2"
                  opacity="0.3"
                />
              );
            }
            return null;
          })
        )}
      </svg>
      
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan text-sm opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
      >
        Cliquez pour créer des ondes
      </motion.div>
    </div>
  );
}
