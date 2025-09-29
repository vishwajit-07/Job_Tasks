

import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";

const API_KEY = "d4c2d2da5b341b2ad3a1bdf94226ba1a";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastCity, setLastCity] = useState(localStorage.getItem("lastCity") || "");

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );

      setWeatherData(weatherRes.data);

      // Group forecasts by date
      const grouped = {};
      forecastRes.data.list.forEach((item) => {
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString("en-US", { weekday: "short" });
        if (!grouped[day]) grouped[day] = [];
        grouped[day].push(item);
      });

      // Pick closest to 12:00 PM for each day
      const dailyData = Object.keys(grouped)
        .map((day) => {
          return grouped[day].reduce((closest, item) => {
            const hour = new Date(item.dt * 1000).getHours();
            return Math.abs(hour - 12) < Math.abs(new Date(closest.dt * 1000).getHours() - 12)
              ? item
              : closest;
          });
        })
        .slice(0, 2); // only 2 days

      setForecastData(dailyData);
      localStorage.setItem("lastCity", city);
      setLastCity(city);
    } catch {
      setError("City not found.");
      setWeatherData(null);
      setForecastData([]);
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    if (lastCity) fetchWeather(lastCity);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-700 via-blue-700 to-blue-400 p-5">
      <h1 className="text-center text-3xl font-bold text-white">Weather App</h1>
      <SearchBar onSearch={fetchWeather} />
      {loading && <Loader />}
      {error && <p className="text-center text-red-200 mt-5">{error}</p>}
      <WeatherCard data={weatherData} />
      <div className="grid grid-cols-2 gap-4 mt-6">
        {forecastData.map((f, idx) => (
          <ForecastCard key={idx} forecast={f} />
        ))}
      </div>

    </div>
  );
}

export default App;
