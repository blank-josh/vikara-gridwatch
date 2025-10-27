import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle, Info, TrendingDown, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

interface Alert {
  id: string;
  type: "info" | "success" | "warning" | "error";
  message: string;
  timestamp: string;
}

export const AlertPanel = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "success",
      message: "System efficiency reached 98.5% - optimal performance",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const alertTypes: Array<"info" | "success" | "warning"> = ["info", "success", "warning"];
      const messages = [
        "Battery temperature stabilized at optimal level",
        "Solar intensity increased - charging rate optimized",
        "Grid connection stable - smooth power flow",
        "Energy savings milestone reached: 5 kWh today",
        "State of Health improved by 0.2%",
      ];

      const randomType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];

      const newAlert: Alert = {
        id: Date.now().toString(),
        type: randomType,
        message: randomMessage,
        timestamp: new Date().toLocaleTimeString(),
      };

      setAlerts((prev) => [newAlert, ...prev].slice(0, 5));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: Alert["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5" />;
      case "warning":
        return <AlertCircle className="w-5 h-5" />;
      case "error":
        return <TrendingDown className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getColorClass = (type: Alert["type"]) => {
    switch (type) {
      case "success":
        return "text-green-500 border-green-500/20 bg-green-500/10";
      case "warning":
        return "text-yellow-500 border-yellow-500/20 bg-yellow-500/10";
      case "error":
        return "text-red-500 border-red-500/20 bg-red-500/10";
      default:
        return "text-blue-500 border-blue-500/20 bg-blue-500/10";
    }
  };

  return (
    <div className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-foreground">System Alerts</h3>
        <TrendingUp className="w-5 h-5 text-primary animate-pulse" />
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start gap-3 p-4 rounded-xl border ${getColorClass(alert.type)}`}
            >
              <div className="mt-0.5">{getIcon(alert.type)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.timestamp}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
