import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherStats from "./components/WeatherStats";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import Loading from "./components/Loading";

import {
  searchCity,
  getWeather,
} from "./services/weatherApi";

import "./App.css";

function App() {

  const [location, setLocation] =
    useState(null);

  const [weather, setWeather] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [darkMode, setDarkMode] =
    useState(false);

  const fetchWeather = async (city) => {

    try {

      setLoading(true);
      setError("");

      const place =
        await searchCity(city);

      const weatherData =
        await getWeather(
          place.latitude,
          place.longitude
        );

      setLocation(place);
      setWeather(weatherData);

    } catch (err) {

      setError(
        err.message ||
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchWeather("Bhopal");

  }, []);

  return (
    <div
      className={
        darkMode
          ? "app dark"
          : "app"
      }
    >

      <div className="container">

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <SearchBar
          onSearch={fetchWeather}
        />

        {loading && <Loading />}

        {error && !loading && (
          <div className="error-box">
            ❌ {error}
          </div>
        )}

        {weather &&
          location &&
          !loading &&
          !error && (
            <>
              <CurrentWeather
                weather={weather}
                location={location}
              />

              <WeatherStats
                weather={weather}
              />

              <HourlyForecast
                weather={weather}
              />

              <WeeklyForecast
                weather={weather}
              />
            </>
          )}

        <footer>
          Weather data powered by Open-Meteo
        </footer>

      </div>

    </div>
  );
}

export default App;