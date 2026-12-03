import { useEffect, useState } from 'react'
import { fromFetch } from 'rxjs/fetch'
import './App.css'

function App() {
  const [cityInput, setCityInput] = useState('')
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

useEffect(() => {
  if (!city) return

  setWeather(null)
  setError('')
  setLoading(true)

  const params = new URLSearchParams({
    q: city,
    units: 'metric',
    appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
  })

  const subscription = fromFetch(
    `https://api.openweathermap.org/data/2.5/weather?${params}`,
    {
      selector: async (response) => {
        if (response.status === 404) {
          throw new Error('City not found. Check the spelling and try again.')
        }

        if (response.status === 401) {
          throw new Error('OpenWeatherMap did not accept the API key.')
        }

        if (!response.ok) {
          throw new Error(`Weather request failed (${response.status}).`)
        }

        return response.json()
      },
    },
  ).subscribe({
    next(data) {
      setWeather(data)
      setLoading(false)
    },
    error(requestError) {
      setError(requestError.message)
      setLoading(false)
    },
  })

  return () => subscription.unsubscribe()
}, [city])

 function handleSearch(event) {
    event.preventDefault()

    const trimmedCity = cityInput.trim()
    if (trimmedCity) {
      setCity(trimmedCity)
    }
  }

  return (
    <main>
      <h1>Weather App</h1>

      <form onSubmit={handleSearch}>
        <label htmlFor="city">City name</label>
        <input
          id="city"
          type="text"
          placeholder="e.g., Toronto"
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
          required
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p role="status">Loading weather…</p>}
{error && <p role="alert">{error}</p>}

{weather && (
  <section>
    <h2>{weather.name}, {weather.sys.country}</h2>
    <p>{Math.round(weather.main.temp)} °C</p>
    <p>{weather.weather[0].description}</p>
  </section>
)}
    </main>
  )
}

export default App