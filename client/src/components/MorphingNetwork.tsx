import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export default function MorphingNetwork() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  useEffect(() => {
    const initialNodes: Node[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: 15 + (i % 4) * 25,
      y: 15 + Math.floor(i / 4) * 35,
      targetX: 15 + (i % 4) * 25,
      targetY: 15 + Math.floor(i / 4) * 35,
    }));
    setNodes(initialNodes);

    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        targetX: node.targetX + (Math.random() - 0.5) * 5,
        targetY: node.targetY + (Math.random() - 0.5) * 5,
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getConnections = () => {
    const connections: { from: Node; to: Node; distance: number }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 30) {
          connections.push({ from: nodes[i], to: nodes[j], distance });
        }
      }
    }
    return connections;
  };

  const connections = getConnections();

  return (
    <div className="w-full h-80 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 rounded-xl overflow-hidden relative group">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="morph-glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connections */}
        {connections.map((conn, i) => {
          const opacity = Math.max(0, 1 - conn.distance / 30);
          return (
            <motion.line
              key={`${conn.from.id}-${conn.to.id}`}
              x1={conn.from.x}
              y1={conn.from.y}
              x2={conn.to.x}
              y2={conn.to.y}
              stroke="#38BDF8"
              strokeWidth="0.3"
              opacity={opacity * 0.5}
              filter="url(#morph-glow)"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isHovered = hoveredNode === node.id;
          
          return (
            <g key={node.id}>
              {isHovered && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="3"
                  fill="#38BDF8"
                  opacity="0.2"
                  animate={{ scale: [1, 2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              <motion.circle
                animate={{
                  x: node.targetX - node.x,
                  y: node.targetY - node.y,
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
                onAnimationComplete={() => {
                  setNodes(prev => prev.map(n => 
                    n.id === node.id ? { ...n, x: n.targetX, y: n.targetY } : n
                  ));
                }}
                cx={node.x}
                cy={node.y}
                r={isHovered ? "2" : "1.2"}
                fill={isHovered ? "#38BDF8" : "#60A5FA"}
                style={{ cursor: 'pointer' }}
                whileHover={{ scale: 1.5 }}
                onHoverStart={() => setHoveredNode(node.id)}
                onHoverEnd={() => setHoveredNode(null)}
                filter="url(#morph-glow)"
              />
            </g>
          );
        })}
      </svg>
      
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan text-sm opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
      >
        Réseau morphing en temps réel
      </motion.div>
    </div>
  );
}
