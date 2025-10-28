import { motion } from "framer-motion";
import { Lightbulb, Zap, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

interface RecommendationData {
  recommended_source: string;
  reason: string;
  confidence: string;
  warnings: string[];
  efficiency_tips: string[];
}

interface EnergyRecommendationProps {
  solarVoltage: number;
  weatherData: any;
}

export const EnergyRecommendation = ({ solarVoltage, weatherData }: EnergyRecommendationProps) => {
  const [recommendation, setRecommendation] = useState<RecommendationData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRecommendation = async () => {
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
        setRecommendation(data);
      }
    } catch (error) {
      console.error("Error fetching recommendation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendation();
  }, [solarVoltage, weatherData]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-card/50 backdrop-blur-sm border border-border p-6 shadow-lg"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-32"></div>
          <div className="h-8 bg-muted rounded w-48"></div>
        </div>
      </motion.div>
    );
  }

  if (!recommendation) return null;

  const confidenceColor = {
    High: "bg-success/20 text-success",
    Medium: "bg-warning/20 text-warning",
    Low: "bg-destructive/20 text-destructive",
  }[recommendation.confidence] || "bg-muted text-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-xl bg-card/50 backdrop-blur-sm border border-border p-6 shadow-lg hover:shadow-glow transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-secondary/10">
          <Zap className="w-5 h-5 text-secondary" />
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${confidenceColor}`}>
          {recommendation.confidence} Confidence
        </span>
      </div>

      <h3 className="text-sm font-medium text-muted-foreground mb-2">Energy Recommendation</h3>

      <div className="space-y-4">
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-foreground">
              {recommendation.recommended_source}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{recommendation.reason}</p>
        </div>

        {recommendation.warnings.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <p className="text-xs font-semibold text-warning">Warnings</p>
            </div>
            <div className="space-y-1">
              {recommendation.warnings.map((warning, idx) => (
                <p key={idx} className="text-xs text-muted-foreground">
                  {warning}
                </p>
              ))}
            </div>
          </div>
        )}

        {recommendation.efficiency_tips.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              <p className="text-xs font-semibold text-primary">Efficiency Tips</p>
            </div>
            <div className="space-y-1">
              {recommendation.efficiency_tips.map((tip, idx) => (
                <p key={idx} className="text-xs text-muted-foreground">
                  {tip}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
