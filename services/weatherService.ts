
// Şanlıurfa Coordinates
const LAT = 37.1674;
const LON = 38.7955;

export interface WeatherData {
  temp: number;
  condition: string;
  code: number;
}

export const getUrfaWeather = async (): Promise<WeatherData> => {
  try {
    // Open-Meteo API (Free, No Key required)
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true&timezone=auto`
    );
    const data = await response.json();
    
    if (!data.current_weather) {
      throw new Error("Weather data not found");
    }

    return {
      temp: Math.round(data.current_weather.temperature),
      code: data.current_weather.weathercode,
      condition: getWeatherCondition(data.current_weather.weathercode)
    };
  } catch (error) {
    console.error("Weather Error:", error);
    // Fallback data if API fails
    return { temp: 35, condition: 'Güneşli', code: 0 }; 
  }
};

// WMO Weather interpretation codes (WW)
const getWeatherCondition = (code: number): string => {
  if (code === 0) return 'Açık';
  if (code === 1 || code === 2 || code === 3) return 'Parçalı Bulutlu';
  if (code === 45 || code === 48) return 'Sisli';
  if (code >= 51 && code <= 67) return 'Yağmurlu';
  if (code >= 71 && code <= 77) return 'Kar Yağışlı';
  if (code >= 80 && code <= 82) return 'Sağanak Yağış';
  if (code >= 95) return 'Fırtına';
  return 'Açık';
};
