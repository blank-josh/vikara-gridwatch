export interface MicrogridData {
  voltage: number;
  current: number;
  power: number;
  batteryTemperature: number;
  soh: number; // State of Health
  dod: number; // Depth of Discharge
  efficiency: number;
  solarIntensity: number;
  relayState: boolean;
  timestamp: string;
}

export function generateSimulatedData(): MicrogridData {
  // Based on real microgrid data: voltage 8.85-16.50V, current 5.90-11.00mA
  const voltage = +(8.85 + Math.random() * 7.65).toFixed(2);
  const current = +(5.90 + Math.random() * 5.10).toFixed(2);
  const power = +(voltage * current).toFixed(2);
  const batteryTemperature = +(25 + Math.random() * 15).toFixed(1);
  const soh = +(95 + Math.random() * 5).toFixed(2);
  const dod = +(Math.random() * 20).toFixed(2);
  const efficiency = +(85 + Math.random() * 14).toFixed(2);
  const solarIntensity = +(200 + Math.random() * 700).toFixed(2);
  const relayState = Math.random() > 0.3; // 70% chance relay is ON
  const timestamp = new Date().toLocaleTimeString();

  return {
    voltage,
    current,
    power,
    batteryTemperature,
    soh,
    dod,
    efficiency,
    solarIntensity,
    relayState,
    timestamp,
  };
}
