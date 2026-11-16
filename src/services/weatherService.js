// Fetch the weather forecast from Open-Meteo
export async function getWeatherForecast() {
  // Example location: Phoenix, Arizona
  const latitude = 33.4484;
  const longitude = -112.0740;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&temperature_unit=fahrenheit&timezone=America%2FPhoenix&forecast_days=7`;

  try {
    const response = await fetch(url);

    // Check whether the API request succeeded
    if (!response.ok) {
      throw new Error("Unable to fetch weather forecast.");
    }

    // Convert the API response into JavaScript data
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
}