import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Connection {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
}

export default function ConnectionsAnimation() {
  const [connections, setConnections] = useState<Connection[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newConnection: Connection = {
        id: Math.random().toString(),
        x1: Math.random() * 100,
        y1: Math.random() * 100,
        x2: Math.random() * 100,
        y2: Math.random() * 100,
        progress: 0,
      };

      setConnections(prev => {
        const updated = prev.map(conn => ({
          ...conn,
          progress: conn.progress + 0.05
        })).filter(conn => conn.progress < 1);
        
        return [...updated, newConnection].slice(-8);
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {connections.map((conn) => (
          <g key={conn.id}>
            <motion.line
              x1={conn.x1}
              y1={conn.y1}
              x2={conn.x2}
              y2={conn.y2}
              stroke="url(#line-gradient)"
              strokeWidth="0.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: conn.progress,
                opacity: conn.progress < 0.5 ? conn.progress * 2 : (1 - conn.progress) * 2
              }}
            />
            <motion.circle
              cx={conn.x1 + (conn.x2 - conn.x1) * conn.progress}
              cy={conn.y1 + (conn.y2 - conn.y1) * conn.progress}
              r="0.4"
              fill="#38BDF8"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: conn.progress < 0.5 ? conn.progress * 2 : (1 - conn.progress) * 2
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
