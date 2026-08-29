export const getWeatherInfo = (code) => {
  if (code === 0) {
    return {
      icon: "☀️",
      condition: "Clear Sky",
    };
  }

  if (code === 1) {
    return {
      icon: "🌤️",
      condition: "Mainly Clear",
    };
  }

  if (code === 2) {
    return {
      icon: "⛅",
      condition: "Partly Cloudy",
    };
  }

  if (code === 3) {
    return {
      icon: "☁️",
      condition: "Overcast",
    };
  }

  if (code >= 45 && code <= 48) {
    return {
      icon: "🌫️",
      condition: "Foggy",
    };
  }

  if (code >= 51 && code <= 57) {
    return {
      icon: "🌦️",
      condition: "Drizzle",
    };
  }

  if (code >= 61 && code <= 67) {
    return {
      icon: "🌧️",
      condition: "Rain",
    };
  }

  if (code >= 71 && code <= 77) {
    return {
      icon: "❄️",
      condition: "Snow",
    };
  }

  if (code >= 80 && code <= 82) {
    return {
      icon: "🌦️",
      condition: "Rain Showers",
    };
  }

  if (code >= 95 && code <= 99) {
    return {
      icon: "⛈️",
      condition: "Thunderstorm",
    };
  }

  return {
    icon: "🌤️",
    condition: "Unknown",
  };
};