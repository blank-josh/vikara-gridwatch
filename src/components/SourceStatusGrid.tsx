import { motion } from "framer-motion";
import { Sun, Wind, Battery, Zap } from "lucide-react";
import { useEffect, useState } from "react";

interface SourcesAnalysis {
  solar: { score: number; status: string; output_v: number };
  wind: { score: number; status: string; speed_kmh: number };
  battery: { score: number; status: string; estimated_level: number };
  grid: { score: number; status: string; cost_per_kwh: number };
}

interface SourceStatusGridProps {
  solarVoltage: number;
  weatherData: any;
}

export const SourceStatusGrid = ({ solarVoltage, weatherData }: SourceStatusGridProps) => {
  const [sources, setSources] = useState<SourcesAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSources = async () => {
    if (!weatherData) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/energy-recommendation`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ solarVoltage, weatherData }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setSources(data.sources_analysis);
      }
    } catch (error) {
      console.error("Error fetching sources:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSources();
  }, [solarVoltage, weatherData]);

  if (loading || !sources) return null;

  const getScoreColor = (score: number) => {
    if (score >= 75) return "text-success";
    if (score >= 50) return "text-warning";
    return "text-destructive";
  };

  const sourceCards = [
    {
      icon: Sun,
      name: "Solar",
      data: sources.solar,
      metric: `${sources.solar.output_v.toFixed(2)}V`,
      bgColor: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      icon: Wind,
      name: "Wind",
      data: sources.wind,
      metric: `${sources.wind.speed_kmh.toFixed(1)} km/h`,
      bgColor: "bg-secondary/10",
      iconColor: "text-secondary",
    },
    {
      icon: Battery,
      name: "Battery",
      data: sources.battery,
      metric: `${sources.battery.estimated_level}%`,
      bgColor: "bg-accent/10",
      iconColor: "text-accent",
    },
    {
      icon: Zap,
      name: "Grid",
      data: sources.grid,
      metric: `₹${sources.grid.cost_per_kwh}/kWh`,
      bgColor: "bg-warning/10",
      iconColor: "text-warning",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {sourceCards.map((source, idx) => (
        <motion.div
          key={source.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden rounded-xl bg-card/50 backdrop-blur-sm border border-border p-4 shadow-lg hover:shadow-glow transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2 rounded-lg ${source.bgColor}`}>
              <source.icon className={`w-4 h-4 ${source.iconColor}`} />
            </div>
            <span className={`text-xl font-bold ${getScoreColor(source.data.score)}`}>
              {source.data.score}
            </span>
          </div>

          <h4 className="text-xs font-medium text-muted-foreground mb-1">{source.name}</h4>
          <p className="text-sm font-semibold text-foreground mb-1">{source.data.status}</p>
          <p className="text-xs text-muted-foreground">{source.metric}</p>
        </motion.div>
      ))}
    </div>
  );
};
