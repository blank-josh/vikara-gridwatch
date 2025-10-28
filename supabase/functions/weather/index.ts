import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Cache weather data for 10 minutes
let weatherCache: any = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const OPENWEATHER_API_KEY = Deno.env.get("OPENWEATHER_API_KEY");
    if (!OPENWEATHER_API_KEY) {
      throw new Error("OPENWEATHER_API_KEY is not configured");
    }

    // Check cache
    const now = Date.now();
    if (weatherCache && (now - cacheTimestamp) < CACHE_DURATION) {
      console.log("Returning cached weather data");
      return new Response(JSON.stringify(weatherCache), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // VIT Chennai coordinates
    const lat = 12.8406;
    const lon = 80.1534;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenWeatherMap API error:", response.status, errorText);
      
      // Return cached data if available
      if (weatherCache) {
        console.log("API failed, returning cached data");
        return new Response(JSON.stringify({ ...weatherCache, cached: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      
      throw new Error(`OpenWeatherMap API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Format the response
    const formattedData = {
      timestamp: new Date().toISOString(),
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      cloud_cover: data.clouds.all,
      wind_speed: (data.wind.speed * 3.6).toFixed(2), // Convert m/s to km/h
      precipitation: data.rain?.["1h"] || 0,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      weather_description: data.weather[0].description,
      weather_icon: data.weather[0].icon,
      sunrise: new Date(data.sys.sunrise * 1000).toISOString(),
      sunset: new Date(data.sys.sunset * 1000).toISOString(),
    };

    // Update cache
    weatherCache = formattedData;
    cacheTimestamp = now;

    return new Response(JSON.stringify(formattedData), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in weather function:", error);
    
    // Return cached data if available
    if (weatherCache) {
      return new Response(JSON.stringify({ ...weatherCache, cached: true, error: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
