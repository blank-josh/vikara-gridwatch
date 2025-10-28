import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { solarVoltage, weatherData } = await req.json();

    if (!solarVoltage || !weatherData) {
      throw new Error("Missing required data: solarVoltage or weatherData");
    }

    const { temperature, cloud_cover, wind_speed, precipitation, humidity } = weatherData;

    // Calculate Solar Score
    let solarScore = 0;
    let solarStatus = "";
    if (cloud_cover < 20 && solarVoltage > 13) {
      solarScore = 100;
      solarStatus = "Excellent";
    } else if (cloud_cover < 40 && solarVoltage > 11) {
      solarScore = 75;
      solarStatus = "Good";
    } else if (cloud_cover < 60 && solarVoltage > 8) {
      solarScore = 50;
      solarStatus = "Fair";
    } else {
      solarScore = 25;
      solarStatus = "Poor";
    }

    // Calculate Wind Score
    let windScore = 0;
    let windStatus = "";
    const windSpeedNum = parseFloat(wind_speed);
    if (windSpeedNum > 20) {
      windScore = 100;
      windStatus = "Excellent";
    } else if (windSpeedNum > 15) {
      windScore = 75;
      windStatus = "Good";
    } else if (windSpeedNum > 10) {
      windScore = 50;
      windStatus = "Fair";
    } else {
      windScore = 25;
      windStatus = "Poor";
    }

    // Estimate battery level based on voltage (simplified)
    const batteryLevel = Math.min(100, Math.max(0, ((solarVoltage - 8) / 8.5) * 100));
    let batteryStatus = "";
    if (batteryLevel > 75) batteryStatus = "Excellent";
    else if (batteryLevel > 50) batteryStatus = "Good";
    else if (batteryLevel > 25) batteryStatus = "Fair";
    else batteryStatus = "Low";

    // Determine recommended source
    let recommendedSource = "";
    let reason = "";
    let confidence = "";

    if (solarScore >= 75) {
      recommendedSource = "Solar";
      reason = `Excellent solar conditions with ${100 - cloud_cover}% clear sky and ${solarVoltage.toFixed(2)}V output`;
      confidence = "High";
    } else if (windScore >= 75) {
      recommendedSource = "Wind";
      reason = `Strong wind conditions at ${windSpeedNum.toFixed(1)} km/h`;
      confidence = "High";
    } else if (solarScore >= 50 || windScore >= 50) {
      recommendedSource = "Hybrid (Solar + Wind)";
      reason = "Moderate conditions for both solar and wind generation";
      confidence = "Medium";
    } else if (batteryLevel > 50) {
      recommendedSource = "Battery";
      reason = `Battery level sufficient at ${batteryLevel.toFixed(0)}%`;
      confidence = "Medium";
    } else {
      recommendedSource = "Grid";
      reason = "Low renewable generation and battery capacity";
      confidence = "High";
    }

    // Generate warnings
    const warnings: string[] = [];
    if (temperature > 38) {
      warnings.push("⚠️ High temperature detected - reduce solar load to prevent overheating");
    }
    if (precipitation > 0) {
      warnings.push("🌧️ Rain detected - protect electrical equipment");
    }
    if (windSpeedNum > 40) {
      warnings.push("💨 High wind warning - secure installations");
    }
    if (batteryLevel < 20) {
      warnings.push("🔋 Battery level critically low");
    }

    // Generate efficiency tips
    const efficiencyTips: string[] = [];
    if (solarScore < 50 && cloud_cover > 60) {
      efficiencyTips.push("Consider scheduling high-power tasks for clearer weather");
    }
    if (batteryLevel > 80 && solarScore > 50) {
      efficiencyTips.push("Excellent time to charge battery systems");
    }
    if (windScore > 75) {
      efficiencyTips.push("High wind conditions optimal for wind turbine operation");
    }
    if (temperature < 15 || temperature > 35) {
      efficiencyTips.push("Temperature outside optimal range - monitor system efficiency");
    }

    const response = {
      timestamp: new Date().toISOString(),
      solar_voltage: solarVoltage,
      weather: {
        temperature,
        cloud_cover,
        wind_speed: windSpeedNum,
        precipitation,
        humidity,
      },
      recommended_source: recommendedSource,
      reason,
      confidence,
      sources_analysis: {
        solar: {
          score: solarScore,
          status: solarStatus,
          output_v: solarVoltage,
        },
        wind: {
          score: windScore,
          status: windStatus,
          speed_kmh: windSpeedNum,
        },
        battery: {
          score: Math.round(batteryLevel),
          status: batteryStatus,
          estimated_level: Math.round(batteryLevel),
        },
        grid: {
          score: 100,
          status: "Always Available",
          cost_per_kwh: 7.5, // INR per kWh (approximate for Tamil Nadu)
        },
      },
      warnings,
      efficiency_tips: efficiencyTips,
    };

    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in energy-recommendation function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
