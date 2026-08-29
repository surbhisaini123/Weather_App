import { getWeatherInfo } from "../utils/weatherUtils";

function WeeklyForecast({ weather }) {
  const daily = weather.daily;

  return (
    <section className="forecast-section">

      <div className="section-header">
        <div>
          <span>Next 7 Days</span>
          <h2>Weekly Forecast</h2>
        </div>
      </div>

      <div className="weekly-list">

        {daily.time.map((date, index) => {

          const day =
            new Date(date).toLocaleDateString(
              "en-US",
              {
                weekday: "short",
              }
            );

          const info = getWeatherInfo(
            daily.weather_code[index]
          );

          return (
            <div
              className="week-item"
              key={date}
            >

              <div className="day">
                {index === 0
                  ? "Today"
                  : day}
              </div>

              <div className="week-weather">
                <span className="week-icon">
                  {info.icon}
                </span>

                <span>
                  {info.condition}
                </span>
              </div>

              <strong>
                {Math.round(
                  daily.temperature_2m_max[
                    index
                  ]
                )}°
              </strong>

              <span className="low-temp">
                {Math.round(
                  daily.temperature_2m_min[
                    index
                  ]
                )}°
              </span>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default WeeklyForecast;