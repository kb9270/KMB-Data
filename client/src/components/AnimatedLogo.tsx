import { motion } from "framer-motion";

interface AnimatedLogoProps {
  size?: number;
  showText?: boolean;
  animate?: boolean;
}

export default function AnimatedLogo({ size = 200, showText = true, animate = true }: AnimatedLogoProps) {
  const scale = size / 200;
  
  // Positions des nœuds formant un hexagone autour du texte
  const centerX = 100;
  const centerY = 100;
  const radius = 70;
  
  const nodes = [
    { x: centerX - 45, y: centerY - 55, size: 22, fill: false, color: "#1a2332" }, // top-left
    { x: centerX + 20, y: centerY - 70, size: 20, fill: false, color: "#1a2332" }, // top
    { x: centerX + 75, y: centerY - 15, size: 16, fill: false, color: "#38BDF8" }, // top-right (cyan ring)
    { x: centerX + 70, y: centerY + 50, size: 22, fill: false, color: "#1a2332" }, // bottom-right
    { x: centerX + 5, y: centerY + 75, size: 20, fill: false, color: "#1a2332" }, // bottom
    { x: centerX - 50, y: centerY + 25, size: 16, fill: true, color: "#38BDF8" }, // bottom-left (filled cyan)
  ];

  const lines = [
    { from: 0, to: 1, color: "#1a2332", width: 4 }, // top-left to top
    { from: 1, to: 5, color: "#38BDF8", width: 4 }, // top to bottom-left (cyan)
    { from: 5, to: 4, color: "#38BDF8", width: 4 }, // bottom-left to bottom (cyan)
    { from: 4, to: 3, color: "#1a2332", width: 4 }, // bottom to bottom-right
    { from: 3, to: 0, color: "#1a2332", width: 4 }, // bottom-right to top-left
  ];

  const nodeVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.08,
        duration: 0.4,
        ease: [0.34, 1.56, 0.64, 1]
      }
    })
  };

  const lineVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.12,
        duration: 0.6,
        ease: "easeInOut"
      }
    })
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.15, 1],
      opacity: [0.5, 0.8, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const textVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.6
      }
    }
  };

  return (
    <div style={{ width: size, height: size * 1.3 }}>
      <svg
        width={size}
        height={size * 1.3}
        viewBox="0 0 200 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        data-testid="logo-animated"
      >
        <defs>
          <filter id="glow-cyan">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="glow-navy">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Glow effects pour les nœuds cyan */}
        {animate && nodes.map((node, i) => node.color === "#38BDF8" && (
          <motion.circle
            key={`glow-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.size + 8}
            fill="#38BDF8"
            opacity="0.2"
            filter="url(#glow-cyan)"
            variants={pulseVariants}
            animate="animate"
          />
        ))}

        {/* Connection lines */}
        {lines.map((line, i) => (
          <motion.line
            key={`line-${i}`}
            x1={nodes[line.from].x}
            y1={nodes[line.from].y}
            x2={nodes[line.to].x}
            y2={nodes[line.to].y}
            stroke={line.color}
            strokeWidth={line.width}
            strokeLinecap="round"
            variants={animate ? lineVariants : undefined}
            initial={animate ? "initial" : undefined}
            animate={animate ? "animate" : undefined}
            custom={i}
            filter={line.color === "#38BDF8" ? "url(#glow-cyan)" : undefined}
          />
        ))}

        {/* Nodes (circles) */}
        {nodes.map((node, i) => (
          <g key={`node-${i}`}>
            {node.fill ? (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill={node.color}
                variants={animate ? nodeVariants : undefined}
                initial={animate ? "initial" : undefined}
                animate={animate ? "animate" : undefined}
                custom={i}
                filter="url(#glow-cyan)"
              />
            ) : (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill="white"
                stroke={node.color}
                strokeWidth={node.size * 0.25}
                variants={animate ? nodeVariants : undefined}
                initial={animate ? "initial" : undefined}
                animate={animate ? "animate" : undefined}
                custom={i}
                filter={node.color === "#38BDF8" ? "url(#glow-cyan)" : undefined}
              />
            )}
          </g>
        ))}

        {/* Text */}
        {showText && (
          <motion.g
            variants={animate ? textVariants : undefined}
            initial={animate ? "initial" : undefined}
            animate={animate ? "animate" : undefined}
          >
            <text
              x="100"
              y="120"
              textAnchor="middle"
              fontSize="36"
              fontWeight="bold"
              fill="#38BDF8"
              letterSpacing="2"
            >
              KMB
            </text>
            <text
              x="100"
              y="155"
              textAnchor="middle"
              fontSize="42"
              fontWeight="bold"
              fill="#1a2332"
              letterSpacing="1"
            >
              NEXUS
            </text>
          </motion.g>
        )}
      </svg>
    </div>
  );
}
