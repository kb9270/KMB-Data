import { motion } from "framer-motion";

interface AnimatedLogoProps {
  size?: number;
  showText?: boolean;
  animate?: boolean;
}

export default function AnimatedLogo({ size = 200, showText = true, animate = true }: AnimatedLogoProps) {
  // Reproduction fidèle du logo de l'image
  const centerX = 100;
  const centerY = 90;
  
  // Positions exactes des 5 nœuds principaux formant un pentagone
  const nodes = [
    { x: centerX - 38, y: centerY - 45, size: 18, fill: false, color: "#1a2332", stroke: 7 }, // top-left (gros)
    { x: centerX + 22, y: centerY - 58, size: 16, fill: false, color: "#1a2332", stroke: 6 }, // top (moyen)
    { x: centerX + 68, y: centerY - 8, size: 13, fill: false, color: "#38BDF8", stroke: 5 }, // right (cyan ring)
    { x: centerX + 60, y: centerY + 48, size: 18, fill: false, color: "#1a2332", stroke: 7 }, // bottom-right (gros)
    { x: centerX, y: centerY + 65, size: 16, fill: false, color: "#1a2332", stroke: 6 }, // bottom (moyen)
    { x: centerX - 43, y: centerY + 18, size: 13, fill: true, color: "#38BDF8", stroke: 0 }, // left (filled cyan)
  ];

  // Lignes de connexion
  const lines = [
    { from: 0, to: 1, color: "#1a2332", width: 5 },
    { from: 1, to: 5, color: "#38BDF8", width: 5 },
    { from: 5, to: 4, color: "#38BDF8", width: 5 },
    { from: 4, to: 3, color: "#1a2332", width: 5 },
    { from: 3, to: 0, color: "#1a2332", width: 5 },
  ];

  const nodeVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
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
        duration: 0.8,
        ease: "easeInOut"
      }
    })
  };

  const pulseVariants = {
    animate: (i: number) => ({
      scale: [1, 1.2, 1],
      opacity: [0.6, 1, 0.6],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.3
      }
    })
  };

  const textVariants = {
    initial: { opacity: 0, y: 20, scale: 0.8 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: 1.5,
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div style={{ width: size, height: size * 1.4 }}>
      <svg
        width={size}
        height={size * 1.4}
        viewBox="0 0 200 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        data-testid="logo-animated"
      >
        <defs>
          <filter id="glow-cyan-strong">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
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
          <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        {/* Glow effects pour les éléments cyan */}
        {animate && nodes.map((node, i) => node.color === "#38BDF8" && (
          <motion.circle
            key={`glow-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.size + 12}
            fill="#38BDF8"
            opacity="0.3"
            filter="url(#glow-cyan-strong)"
            variants={pulseVariants}
            animate="animate"
            custom={i}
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
            filter={line.color === "#38BDF8" ? "url(#glow-cyan-strong)" : undefined}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <g key={`node-${i}`}>
            {node.fill ? (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill="url(#cyan-gradient)"
                variants={animate ? nodeVariants : undefined}
                initial={animate ? "initial" : undefined}
                animate={animate ? "animate" : undefined}
                custom={i}
                filter="url(#glow-cyan-strong)"
              />
            ) : (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill="white"
                stroke={node.color}
                strokeWidth={node.stroke}
                variants={animate ? nodeVariants : undefined}
                initial={animate ? "initial" : undefined}
                animate={animate ? "animate" : undefined}
                custom={i}
                filter={node.color === "#38BDF8" ? "url(#glow-cyan-strong)" : "url(#glow-navy)"}
              />
            )}
          </g>
        ))}

        {/* Text - KMB NEXUS */}
        {showText && (
          <motion.g
            variants={animate ? textVariants : undefined}
            initial={animate ? "initial" : undefined}
            animate={animate ? "animate" : undefined}
          >
            <text
              x="100"
              y="185"
              textAnchor="middle"
              fontSize="42"
              fontWeight="bold"
              fill="url(#cyan-gradient)"
              letterSpacing="4"
              filter="url(#glow-cyan-strong)"
            >
              KMB
            </text>
            <text
              x="100"
              y="230"
              textAnchor="middle"
              fontSize="48"
              fontWeight="bold"
              fill="#1a2332"
              letterSpacing="2"
            >
              NEXUS
            </text>
          </motion.g>
        )}
      </svg>
    </div>
  );
}
