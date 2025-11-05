import { motion } from "framer-motion";

interface AnimatedLogoProps {
  size?: number;
  showText?: boolean;
  animate?: boolean;
}

export default function AnimatedLogo({ size = 120, showText = true, animate = true }: AnimatedLogoProps) {
  const nodeVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  const lineVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.8,
        ease: "easeInOut"
      }
    })
  };

  const glowVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const viewBoxSize = 200;
  const center = viewBoxSize / 2;
  const radius = 60;

  const nodes = [
    { x: center, y: center - radius, size: 12, color: "#1a2332" },
    { x: center + radius * 0.866, y: center + radius * 0.5, size: 12, color: "#1a2332" },
    { x: center - radius * 0.866, y: center + radius * 0.5, size: 12, color: "#1a2332" },
    { x: center + radius * 0.5, y: center - radius * 0.866, size: 10, color: "#38BDF8" },
    { x: center - radius * 0.5, y: center - radius * 0.866, size: 10, color: "#1a2332" },
  ];

  const lines = [
    { from: nodes[0], to: nodes[1], color: "#1a2332", width: 3 },
    { from: nodes[1], to: nodes[2], color: "#38BDF8", width: 3 },
    { from: nodes[2], to: nodes[0], color: "#1a2332", width: 3 },
    { from: nodes[0], to: nodes[3], color: "#38BDF8", width: 2 },
    { from: nodes[0], to: nodes[4], color: "#1a2332", width: 2 },
  ];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        data-testid="logo-animated"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Glow effects */}
        {animate && nodes.map((node, i) => node.color === "#38BDF8" && (
          <motion.circle
            key={`glow-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.size + 6}
            fill="#38BDF8"
            opacity="0.3"
            filter="url(#glow)"
            variants={glowVariants}
            initial="initial"
            animate="animate"
          />
        ))}

        {/* Connection lines */}
        {lines.map((line, i) => (
          <motion.line
            key={`line-${i}`}
            x1={line.from.x}
            y1={line.from.y}
            x2={line.to.x}
            y2={line.to.y}
            stroke={line.color}
            strokeWidth={line.width}
            strokeLinecap="round"
            variants={animate ? lineVariants : undefined}
            initial={animate ? "initial" : undefined}
            animate={animate ? "animate" : undefined}
            custom={i}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.size}
            fill="white"
            stroke={node.color}
            strokeWidth={node.color === "#38BDF8" ? 4 : 3}
            variants={animate ? nodeVariants : undefined}
            initial={animate ? "initial" : undefined}
            animate={animate ? "animate" : undefined}
            custom={i}
          />
        ))}

        {/* Center dot highlight */}
        <motion.circle
          cx={center}
          cy={center}
          r={6}
          fill="#38BDF8"
          variants={animate ? nodeVariants : undefined}
          initial={animate ? "initial" : undefined}
          animate={animate ? "animate" : undefined}
          custom={5}
        />
      </svg>
      
      {showText && (
        <motion.div
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center whitespace-nowrap"
          initial={animate ? { opacity: 0, y: -10 } : undefined}
          animate={animate ? { opacity: 1, y: 0 } : undefined}
          transition={animate ? { delay: 1, duration: 0.6 } : undefined}
        >
          <div className="text-cyan font-bold text-sm tracking-wider">KMB</div>
          <div className="text-navy-900 font-bold text-lg tracking-wide">NEXUS</div>
        </motion.div>
      )}
    </div>
  );
}
