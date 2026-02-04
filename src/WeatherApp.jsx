import React, { useState, useEffect } from "react";
import "./WeatherApp.css";

const API_KEY = "a3d3fcd4c698f96288aa01d5ebd757ee";

function WeatherApp() {
  const [inputCity, setInputCity] = useState("");
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setError(null);

        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await res.json();
        console.log("Weather data from API:", data);
        
        if (data.cod !== 200) {
          setError(data.message);
          setWeather(null);
        } else {
          setWeather(data);
        }
      } catch {
        setError("Failed to fetch weather data");
        setWeather(null);
      }
    };

    fetchWeather();
  }, [city]);

  const handleSearch = () => {
    if (inputCity.trim()) {
      setCity(inputCity.trim());
      setInputCity("");
    }
  };

  const getEmoji = () => {
    if (!weather) return "🌍";
    const type = weather.weather[0].main;
    if (type === "Clear") return "☀️";
    if (type === "Clouds") return "☁️";
    if (type === "Rain") return "🌧️";
    if (type === "Snow") return "❄️";
    if (type === "Thunderstorm") return "⛈️";
    return "🌍";
  };

  return (
    <div className="weather-app">
      <h1 className="title">Weather</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter city"
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <div className="emoji">{getEmoji()}</div>

          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>

          <div className="extra">
            <p>💧 {weather.main.humidity}%</p>
            <p>💨 {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
