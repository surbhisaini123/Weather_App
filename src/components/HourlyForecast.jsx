import { getWeatherInfo } from "../utils/weatherUtils";

function HourlyForecast({ weather }) {
  const hourly = weather.hourly;

  const currentHour =
    new Date().getHours();

  const startIndex = Math.max(
    0,
    currentHour
  );

  const hours = hourly.time.slice(
    startIndex,
    startIndex + 8
  );

  return (
    <section className="forecast-section">

      <div className="section-header">
        <div>
          <span>Today</span>
          <h2>Hourly Forecast</h2>
        </div>
      </div>

      <div className="hourly-list">

        {hours.map((time, index) => {

          const actualIndex =
            startIndex + index;

          const hour = new Date(
            time
          ).toLocaleTimeString([], {
            hour: "numeric",
            hour12: true,
          });

          const info = getWeatherInfo(
            hourly.weather_code[actualIndex]
          );

          return (
            <div
              className="hour-item"
              key={time}
            >

              <p>{hour}</p>

              <div className="hour-icon">
                {info.icon}
              </div>

              <strong>
                {Math.round(
                  hourly.temperature_2m[
                    actualIndex
                  ]
                )}°
              </strong>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default HourlyForecast;