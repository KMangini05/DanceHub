import { useState, useEffect } from "react";
import { getWeatherForecast } from "../services/weatherService";

function WeatherCard() {
  // Store weather information
  const [weather, setWeather] = useState(null);

  // Track loading and errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather when the component loads
  useEffect(() => {
    async function loadWeather() {
      try {
        const data = await getWeatherForecast();
        setWeather(data);
      } catch (err) {
        setError("Unable to load weather information.");
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, []);

  // Display a message while fetching
  if (loading) {
    return <p>Loading weather forecast...</p>;
  }

  // Display an error if the API fails
  if (error) {
    return <p>{error}</p>;
  }

  // Make sure weather data exists
  if (!weather?.daily) {
    return <p>No weather information available.</p>;
  }

  return (
    <div className="weather-card">
      <h3>7-Day Weather Forecast</h3>
      <p>Phoenix, Arizona</p>

      <div className="weather-grid">
        {weather.daily.time.map((date, index) => (
          <div className="weather-day" key={date}>
            <h4>{date}</h4>

            <p>
              <strong>High:</strong>{" "}
              {Math.round(weather.daily.temperature_2m_max[index])}°F
            </p>

            <p>
              <strong>Low:</strong>{" "}
              {Math.round(weather.daily.temperature_2m_min[index])}°F
            </p>

            <p>
              <strong>Rain:</strong>{" "}
              {weather.daily.precipitation_probability_max[index]}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherCard;