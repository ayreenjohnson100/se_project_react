import { weatherConditions } from "./constants.js";

const checkResponse = (res) =>
  res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);

export const getWeather = ({ latitude, longitude }, apiKey) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=${apiKey}`,
  ).then(checkResponse);
};

const getWeatherType = (temperature) => {
  if (temperature >= 86) return "hot";
  if (temperature >= 66) return "warm";
  return "cold";
};

const isDaytime = ({ sunrise, sunset }, now) =>
  sunrise * 1000 < now && now < sunset * 1000;

export const filterWeatherData = (data) => {
  const temperature = Math.round(data.main.temp);
  const condition = data.weather[0].main.toLowerCase();

  return {
    city: data.name,
    temp: { F: temperature },
    type: getWeatherType(temperature),
    condition: weatherConditions[condition] || "clouds",
    isDay: isDaytime(data.sys, Date.now()),
  };
};
