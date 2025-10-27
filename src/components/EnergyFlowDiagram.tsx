import { motion } from "framer-motion";
import { Sun, Battery, Zap, Grid3x3 } from "lucide-react";

export const EnergyFlowDiagram = () => {
  const nodes = [
    { icon: Sun, label: "Solar Panels", color: "text-warning" },
    { icon: Battery, label: "Battery Storage", color: "text-primary" },
    { icon: Zap, label: "Microgrid Load", color: "text-secondary" },
    { icon: Grid3x3, label: "Grid Feedback", color: "text-accent" },
  ];

  return (
    <div className="relative">
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="50%" stopColor="hsl(var(--gradient-mid))" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" />
          </linearGradient>
        </defs>
        
        {/* Animated flow lines */}
        <motion.line
          x1="20%"
          y1="50%"
          x2="35%"
          y2="50%"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          strokeDasharray="10,5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.line
          x1="45%"
          y1="50%"
          x2="60%"
          y2="50%"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          strokeDasharray="10,5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.3 }}
        />
        <motion.line
          x1="70%"
          y1="50%"
          x2="85%"
          y2="50%"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          strokeDasharray="10,5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.6 }}
        />
      </svg>

      <div className="relative z-10 flex justify-between items-center py-12">
        {nodes.map((node, index) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              className={`p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border ${node.color}`}
              whileHover={{ scale: 1.1 }}
              animate={{
                boxShadow: [
                  "0 0 20px hsl(var(--primary) / 0.3)",
                  "0 0 40px hsl(var(--primary) / 0.5)",
                  "0 0 20px hsl(var(--primary) / 0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <node.icon className="w-8 h-8" />
            </motion.div>
            <span className="text-sm font-medium text-muted-foreground text-center max-w-[100px]">
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
