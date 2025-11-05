import { motion } from "framer-motion";
import { useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
}

const initialNodes: Node[] = [
  { id: 1, x: 20, y: 30 },
  { id: 2, x: 50, y: 20 },
  { id: 3, x: 80, y: 35 },
  { id: 4, x: 70, y: 70 },
  { id: 5, x: 30, y: 80 },
  { id: 6, x: 40, y: 50 },
];

export default function InteractiveNodes() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const getConnections = (nodeId: number) => {
    const node = initialNodes.find(n => n.id === nodeId);
    if (!node) return [];
    
    return initialNodes
      .filter(n => n.id !== nodeId)
      .map(n => {
        const dx = n.x - node.x;
        const dy = n.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return { node: n, distance };
      })
      .filter(({ distance }) => distance < 40)
      .map(({ node: n }) => n);
  };

  return (
    <div className="w-full h-64 bg-gradient-to-br from-navy-950 to-navy-900 rounded-xl overflow-hidden relative">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="node-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Draw connections */}
        {hoveredNode && getConnections(hoveredNode).map((targetNode) => {
          const sourceNode = initialNodes.find(n => n.id === hoveredNode)!;
          return (
            <motion.line
              key={`${hoveredNode}-${targetNode.id}`}
              x1={sourceNode.x}
              y1={sourceNode.y}
              x2={targetNode.x}
              y2={targetNode.y}
              stroke="#38BDF8"
              strokeWidth="0.3"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 0.6, pathLength: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          );
        })}

        {/* Draw nodes */}
        {initialNodes.map((node) => {
          const isHovered = hoveredNode === node.id;
          const isConnected = hoveredNode && getConnections(hoveredNode).some(n => n.id === node.id);
          
          return (
            <g key={node.id}>
              {isHovered && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="3"
                  fill="#38BDF8"
                  opacity="0.3"
                  filter="url(#node-glow)"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="1.5"
                fill={isHovered || isConnected ? "#38BDF8" : "#60A5FA"}
                stroke={isHovered ? "#38BDF8" : "none"}
                strokeWidth="0.3"
                style={{ cursor: 'pointer' }}
                whileHover={{ scale: 1.5 }}
                animate={isHovered || isConnected ? { scale: 1.3 } : {}}
                onHoverStart={() => setHoveredNode(node.id)}
                onHoverEnd={() => setHoveredNode(null)}
                filter={isHovered || isConnected ? "url(#node-glow)" : undefined}
              />
            </g>
          );
        })}
      </svg>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan text-sm">
        Survolez les nœuds pour voir les connexions
      </div>
    </div>
  );
}
