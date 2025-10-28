import { motion } from "framer-motion";
import { Cloud, Wind, Droplets, Thermometer } from "lucide-react";
import { useEffect, useState } from "react";

interface WeatherData {
  temperature: number;
  feels_like: number;
  cloud_cover: number;
  wind_speed: string;
  humidity: number;
  weather_description: string;
  weather_icon: string;
  cached?: boolean;
}

export const WeatherWidget = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/weather`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setWeather(data);
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // Update every 5 minutes
    const interval = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-card/50 backdrop-blur-sm border border-border p-6 shadow-lg"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-24"></div>
          <div className="h-12 bg-muted rounded w-32"></div>
        </div>
      </motion.div>
    );
  }

  if (!weather) return null;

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
          <Cloud className="w-5 h-5 text-primary" />
        </div>
        {weather.cached && (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-warning/20 text-warning">
            CACHED
          </span>
        )}
      </div>

      <h3 className="text-sm font-medium text-muted-foreground mb-2">Weather Conditions</h3>

      <div className="space-y-4">
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-foreground">
              {weather.temperature.toFixed(1)}°C
            </span>
          </div>
          <p className="text-sm text-muted-foreground capitalize">
            {weather.weather_description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Cloud Cover</p>
              <p className="text-sm font-semibold text-foreground">{weather.cloud_cover}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-secondary" />
            <div>
              <p className="text-xs text-muted-foreground">Wind Speed</p>
              <p className="text-sm font-semibold text-foreground">{weather.wind_speed} km/h</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="text-sm font-semibold text-foreground">{weather.humidity}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-destructive" />
            <div>
              <p className="text-xs text-muted-foreground">Feels Like</p>
              <p className="text-sm font-semibold text-foreground">{weather.feels_like.toFixed(1)}°C</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
