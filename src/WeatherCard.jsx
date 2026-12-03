export default function WeatherCard({ weather }) {
  const condition = weather.weather[0]

  return (
    <section className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
        alt={condition.description}
        width="100"
        height="100"
      />

      <p>{Math.round(weather.main.temp)} °C</p>
      <p>{condition.description}</p>

      <dl>
        <dt>Feels like</dt>
        <dd>{Math.round(weather.main.feels_like)} °C</dd>

        <dt>Humidity</dt>
        <dd>{weather.main.humidity}%</dd>

        <dt>Wind speed</dt>
        <dd>{weather.wind.speed} m/s</dd>

        <dt>Pressure</dt>
        <dd>{weather.main.pressure} hPa</dd>
      </dl>
    </section>
  )
}