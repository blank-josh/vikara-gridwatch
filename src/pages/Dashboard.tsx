import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LiveIndicator } from "@/components/LiveIndicator";
import { MetricCard } from "@/components/MetricCard";
import { BatteryGauge } from "@/components/BatteryGauge";
import { EfficiencyBar } from "@/components/EfficiencyBar";
import { EnergyFlowDiagram } from "@/components/EnergyFlowDiagram";
import { TimeRangeSelector } from "@/components/TimeRangeSelector";
import { AlertPanel } from "@/components/AlertPanel";
import { WeatherWidget } from "@/components/WeatherWidget";
import { EnergyRecommendation } from "@/components/EnergyRecommendation";
import { SourceStatusGrid } from "@/components/SourceStatusGrid";
import { generateSimulatedData, MicrogridData } from "@/utils/simulateData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Zap, Activity, Battery, Thermometer, Sun, TrendingUp, Gauge, ArrowLeft, Download, Power } from "lucide-react";
import { toast } from "sonner";

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<MicrogridData>(generateSimulatedData());
  const [history, setHistory] = useState<MicrogridData[]>([]);
  const [timeRange, setTimeRange] = useState("1h");
  const [weatherData, setWeatherData] = useState<any>(null);

  // Fetch weather data
  useEffect(() => {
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
          const weatherRes = await response.json();
          setWeatherData(weatherRes);
        }
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
    // Refresh every 5 minutes
    const interval = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleExportData = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `vikara-data-${new Date().toISOString()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateSimulatedData();
      setData(newData);
      setHistory((prev) => [...prev.slice(-19), newData]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-primary">
            Vikara Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">Real-time microgrid monitoring</p>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <LiveIndicator />
          <Button onClick={handleExportData} variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Data
          </Button>
        </div>
      </header>

      {/* Time Range Selector */}
      <div className="mb-6 flex justify-center">
        <TimeRangeSelector selectedRange={timeRange} onRangeChange={setTimeRange} />
      </div>

      {/* Weather & Recommendation Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <WeatherWidget />
        <EnergyRecommendation solarVoltage={data.voltage} weatherData={weatherData} />
      </div>

      {/* Energy Source Status Grid */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-foreground">Energy Sources Status</h3>
        <SourceStatusGrid solarVoltage={data.voltage} weatherData={weatherData} />
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <MetricCard
          title="Voltage"
          value={data.voltage}
          unit="V"
          icon={Zap}
          trend="stable"
        />
        <MetricCard
          title="Current"
          value={data.current}
          unit="mA"
          icon={Activity}
          trend="up"
        />
        <MetricCard
          title="Power"
          value={data.power}
          unit="mW"
          icon={Zap}
          trend="up"
        />
        <MetricCard
          title="Battery Temperature"
          value={data.batteryTemperature}
          unit="°C"
          icon={Thermometer}
          trend="stable"
          decimals={1}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden rounded-xl bg-card/50 backdrop-blur-sm border border-border p-6 shadow-lg hover:shadow-glow transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Power className="w-5 h-5 text-primary" />
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
              data.relayState 
                ? "bg-success/20 text-success" 
                : "bg-muted text-muted-foreground"
            }`}>
              {data.relayState ? "ON" : "OFF"}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Relay Status</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">
              {data.relayState ? "Active" : "Inactive"}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6"
        >
          <h3 className="text-xl font-semibold mb-4 text-foreground">Voltage & Current Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="timestamp"
                stroke="hsl(var(--muted-foreground))"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="voltage"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
                name="Voltage (V)"
              />
              <Line
                type="monotone"
                dataKey="current"
                stroke="hsl(var(--secondary))"
                strokeWidth={2}
                dot={false}
                name="Current (A)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6"
        >
          <h3 className="text-xl font-semibold mb-4 text-foreground">Power Output</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="timestamp"
                stroke="hsl(var(--muted-foreground))"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="power"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                dot={false}
                name="Power (W)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Battery & Efficiency Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6 flex items-center justify-center"
        >
          <BatteryGauge percentage={data.soh} label="State of Health" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6"
        >
          <div className="space-y-8">
            <EfficiencyBar value={data.efficiency} label="System Efficiency" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Depth of Discharge"
                value={data.dod}
                unit="%"
                icon={Battery}
                trend="down"
              />
              <MetricCard
                title="Solar Intensity"
                value={data.solarIntensity}
                unit="W/m²"
                icon={Sun}
                trend="up"
              />
              <MetricCard
                title="Overall Performance"
                value={data.efficiency}
                unit="%"
                icon={TrendingUp}
                trend="up"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Energy Flow and Alert Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-8"
        >
          <h3 className="text-2xl font-semibold mb-6 text-foreground text-center">
            Energy Flow Architecture
          </h3>
          <EnergyFlowDiagram />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <AlertPanel />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
