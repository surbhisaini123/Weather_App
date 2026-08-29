import { getWeatherInfo } from "../utils/weatherUtils";

function CurrentWeather({ weather, location }) {
  const current = weather.current;

  const weatherInfo = getWeatherInfo(
    current.weather_code
  );

  return (
    <section className="current-weather">

      <div className="current-left">

        <p className="greeting">
          Current Weather
        </p>

        <div className="location-name">
          <span>📍</span>
          <div>
            <h2>{location.name}</h2>

            <p>
              {location.admin1
                ? `${location.admin1}, `
                : ""}
              {location.country}
            </p>
          </div>
        </div>

        <div className="temperature-area">

          <div className="big-icon">
            {weatherInfo.icon}
          </div>

          <div>
            <div className="temperature">
              {Math.round(current.temperature_2m)}
              <span>°C</span>
            </div>

            <h3>
              {weatherInfo.condition}
            </h3>

            <p>
              Feels like{" "}
              {Math.round(
                current.apparent_temperature
              )}
              °C
            </p>
          </div>

        </div>

      </div>

      <div className="date-card">

        <span>Today's Forecast</span>

        <h3>
          {new Date().toLocaleDateString(
            "en-US",
            {
              weekday: "long",
            }
          )}
        </h3>

        <p>
          {new Date().toLocaleDateString(
            "en-US",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )}
        </p>

      </div>

    </section>
  );
}

export default CurrentWeather;