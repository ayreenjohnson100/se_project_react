import "./WeatherCard.css";

const weatherIcons = import.meta.glob("../../assets/{day,night}-*.svg", {
  eager: true,
  import: "default",
});

function WeatherCard({ weatherData }) {
  const timeOfDay = weatherData.isDay ? "day" : "night";
  const iconUrl =
    weatherIcons[`../../assets/${timeOfDay}-${weatherData.condition}.svg`];

  return (
    <section className={`weather-card weather-card_time_${timeOfDay}`}>
      <p className="weather-card__temp">{weatherData.temp.F}°F</p>
      {iconUrl && (
        <img
          className="weather-card__image"
          src={iconUrl}
          alt={`${timeOfDay} ${weatherData.condition}`}
        />
      )}
    </section>
  );
}

export default WeatherCard;
