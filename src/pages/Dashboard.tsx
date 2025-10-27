import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LiveIndicator } from "@/components/LiveIndicator";
import { MetricCard } from "@/components/MetricCard";
import { BatteryGauge } from "@/components/BatteryGauge";
import { EfficiencyBar } from "@/components/EfficiencyBar";
import { EnergyFlowDiagram } from "@/components/EnergyFlowDiagram";
import { generateSimulatedData, MicrogridData } from "@/utils/simulateData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Zap, Activity, Battery, Thermometer, Sun, TrendingUp, Gauge, ArrowLeft } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<MicrogridData>(generateSimulatedData());
  const [history, setHistory] = useState<MicrogridData[]>([]);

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
        <LiveIndicator />
      </header>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
          unit="A"
          icon={Activity}
          trend="up"
        />
        <MetricCard
          title="Power"
          value={data.power}
          unit="W"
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

      {/* Energy Flow Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-8 mb-8"
      >
        <h3 className="text-2xl font-semibold mb-6 text-foreground text-center">
          Energy Flow Architecture
        </h3>
        <EnergyFlowDiagram />
      </motion.div>
    </div>
  );
};

export default Dashboard;
