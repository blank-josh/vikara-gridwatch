import { motion } from "framer-motion";
import { Hero } from "@/components/Hero";
import { EnergyFlowDiagram } from "@/components/EnergyFlowDiagram";
import { FeatureCard } from "@/components/FeatureCard";
import { Activity, Zap, TrendingUp, Database, Shield, BarChart3 } from "lucide-react";
import CountUp from "react-countup";
import batteryImage from "@/assets/battery-storage.jpg";
import solarImage from "@/assets/solar-panels.jpg";
import controlImage from "@/assets/control-center.jpg";

const Index = () => {
  const metrics = [
    { label: "Efficiency", value: 98.2, unit: "%", icon: Activity },
    { label: "Active Nodes", value: 5, unit: "", icon: Zap },
    { label: "Energy Saved", value: 4.2, unit: "kWh", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Hero />

      {/* Key Metrics Snapshot */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Real-Time Performance
            </h2>
            <p className="text-lg text-muted-foreground">
              Live metrics from your microgrid ecosystem
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-8 text-center"
              >
                <motion.div
                  className="inline-block p-4 rounded-xl bg-primary/10 mb-4"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 20px hsl(var(--primary) / 0.2)",
                      "0 0 40px hsl(var(--primary) / 0.4)",
                      "0 0 20px hsl(var(--primary) / 0.2)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <metric.icon className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="text-5xl font-bold text-foreground mb-2">
                  <CountUp end={metric.value} decimals={metric.unit === "kWh" ? 1 : 0} duration={2} />
                  <span className="text-2xl ml-1 text-muted-foreground">{metric.unit}</span>
                </h3>
                <p className="text-lg text-muted-foreground">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Vikara uses intelligent data analysis to enhance microgrid performance and sustainability. 
              By monitoring critical metrics in real-time, we empower communities to optimize energy usage, 
              reduce waste, and accelerate the transition to renewable energy.
            </p>
            <div className="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-primary font-semibold">Precision Engineering for a Sustainable Future</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Advanced Monitoring Technology
            </h2>
            <p className="text-lg text-muted-foreground">
              Enterprise-grade infrastructure for complete microgrid control
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Battery Intelligence"
              description="Advanced monitoring of state of health, depth of discharge, and temperature with predictive maintenance algorithms."
              icon={Database}
              image={batteryImage}
              index={0}
            />
            <FeatureCard
              title="Solar Optimization"
              description="Real-time solar intensity tracking and power conversion efficiency with automated MPPT control."
              icon={Zap}
              image={solarImage}
              index={1}
            />
            <FeatureCard
              title="Grid Management"
              description="Smart load balancing and grid synchronization with comprehensive analytics and reporting."
              icon={BarChart3}
              image={controlImage}
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Energy Flow Visualization */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Energy Flow Architecture
            </h2>
            <p className="text-lg text-muted-foreground">
              Seamless integration from generation to consumption
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-8"
          >
            <EnergyFlowDiagram />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <div className="h-px w-full bg-gradient-primary mb-8 opacity-50" />
          <p className="text-muted-foreground">
            Built with precision for sustainable energy management
          </p>
          <p className="text-sm text-muted-foreground/60 mt-2">
            Vikara © 2025 | Intelligent Microgrid Solutions
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
