import { motion } from "framer-motion";
import CountUp from "react-countup";

interface EfficiencyBarProps {
  value: number;
  label?: string;
}

export const EfficiencyBar = ({ value, label = "System Efficiency" }: EfficiencyBarProps) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <span className="text-2xl font-bold text-foreground">
          <CountUp end={value} decimals={2} duration={1} preserveValue />
          <span className="text-sm ml-1">%</span>
        </span>
      </div>
      
      <div className="relative h-4 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <motion.div
            className="h-full w-full"
            animate={{
              backgroundPosition: ["0% center", "200% center"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};
