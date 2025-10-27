import { motion } from "framer-motion";
import CountUp from "react-countup";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number;
  unit: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  decimals?: number;
}

export const MetricCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend = "stable",
  decimals = 2,
}: MetricCardProps) => {
  const trendColor = {
    up: "text-success",
    down: "text-destructive",
    stable: "text-muted-foreground",
  }[trend];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-xl bg-card/50 backdrop-blur-sm border border-border p-6 shadow-lg hover:shadow-glow transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <span className={`text-xs font-medium ${trendColor}`}>
          {trend === "up" && "↑"}
          {trend === "down" && "↓"}
          {trend === "stable" && "━"}
        </span>
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-foreground">
          <CountUp
            end={value}
            decimals={decimals}
            duration={1}
            preserveValue
          />
        </span>
        <span className="text-sm font-medium text-muted-foreground">{unit}</span>
      </div>
    </motion.div>
  );
};
