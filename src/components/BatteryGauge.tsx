import { motion } from "framer-motion";
import CountUp from "react-countup";

interface BatteryGaugeProps {
  percentage: number;
  label?: string;
}

export const BatteryGauge = ({ percentage, label = "State of Health" }: BatteryGaugeProps) => {
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg className="transform -rotate-90 w-40 h-40">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r="60"
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            fill="none"
            className="opacity-20"
          />
          {/* Progress circle */}
          <motion.circle
            cx="80"
            cy="80"
            r="60"
            stroke="url(#gradient)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor="hsl(var(--gradient-mid))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">
            <CountUp end={percentage} decimals={1} duration={1} preserveValue />
          </span>
          <span className="text-sm text-muted-foreground">%</span>
        </div>
      </div>
      
      <p className="mt-4 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
};
