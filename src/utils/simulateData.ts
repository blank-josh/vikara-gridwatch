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

// Persistent state for continuous data simulation
let currentState = {
  voltage: 16.50, // Start uncovered (high voltage)
  current: 11.00,
  batteryTemperature: 30.0,
  soh: 98.0,
  dod: 5.0,
  efficiency: 95.0,
  solarIntensity: 850.0,
  relayState: true,
  isCovered: false,
  transitionProgress: 0,
  stateChangeCounter: 0,
};

export function generateSimulatedData(): MicrogridData {
  // Simulate covering/uncovering with smooth transitions
  currentState.stateChangeCounter++;
  
  // Randomly trigger state change every 15-25 cycles (~30-50 seconds)
  if (currentState.stateChangeCounter > 15 + Math.random() * 10) {
    currentState.isCovered = !currentState.isCovered;
    currentState.stateChangeCounter = 0;
    currentState.transitionProgress = 0;
  }

  // Smooth transition between states
  if (currentState.transitionProgress < 1) {
    currentState.transitionProgress += 0.15; // Gradual change
  }

  // Target values based on covered/uncovered state
  const targetVoltage = currentState.isCovered 
    ? 8.85 + Math.random() * 1.5  // Covered: 8.85-10.35V
    : 15.50 + Math.random() * 1.0; // Uncovered: 15.50-16.50V
  
  const targetCurrent = currentState.isCovered
    ? 5.90 + Math.random() * 1.5  // Covered: 5.90-7.40mA
    : 10.00 + Math.random() * 1.0; // Uncovered: 10.00-11.00mA

  const targetSolarIntensity = currentState.isCovered
    ? 200 + Math.random() * 150   // Covered: 200-350 W/m²
    : 800 + Math.random() * 200;  // Uncovered: 800-1000 W/m²

  const targetEfficiency = currentState.isCovered
    ? 75 + Math.random() * 5      // Covered: lower efficiency
    : 92 + Math.random() * 7;     // Uncovered: higher efficiency

  // Smooth interpolation to target values
  const t = Math.min(currentState.transitionProgress, 1);
  currentState.voltage = +(currentState.voltage + (targetVoltage - currentState.voltage) * t * 0.3).toFixed(2);
  currentState.current = +(currentState.current + (targetCurrent - currentState.current) * t * 0.3).toFixed(2);
  currentState.solarIntensity = +(currentState.solarIntensity + (targetSolarIntensity - currentState.solarIntensity) * t * 0.3).toFixed(2);
  currentState.efficiency = +(currentState.efficiency + (targetEfficiency - currentState.efficiency) * t * 0.3).toFixed(2);

  // Calculate power from voltage and current
  const power = +(currentState.voltage * currentState.current).toFixed(2);

  // Slowly varying parameters with small fluctuations
  currentState.batteryTemperature = +(currentState.batteryTemperature + (Math.random() - 0.5) * 0.2).toFixed(1);
  currentState.batteryTemperature = Math.max(25, Math.min(40, currentState.batteryTemperature)); // Clamp 25-40°C
  
  currentState.soh = +(currentState.soh + (Math.random() - 0.5) * 0.05).toFixed(2);
  currentState.soh = Math.max(95, Math.min(100, currentState.soh)); // Clamp 95-100%
  
  currentState.dod = +(currentState.dod + (Math.random() - 0.5) * 0.5).toFixed(2);
  currentState.dod = Math.max(0, Math.min(20, currentState.dod)); // Clamp 0-20%

  // Relay state based on voltage threshold
  const voltageThreshold = 9.5;
  currentState.relayState = currentState.voltage > voltageThreshold;

  const timestamp = new Date().toLocaleTimeString();

  return {
    voltage: currentState.voltage,
    current: currentState.current,
    power,
    batteryTemperature: currentState.batteryTemperature,
    soh: currentState.soh,
    dod: currentState.dod,
    efficiency: currentState.efficiency,
    solarIntensity: currentState.solarIntensity,
    relayState: currentState.relayState,
    timestamp,
  };
}
