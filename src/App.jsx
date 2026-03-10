import { useState, useEffect, useRef } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import CurrentWeather from './components/CurrentWeather'
import DailyForecast from './components/DailyForecast'
import HourlyForecast from './components/HourlyForecast'

const weatherCodeMap = {
  0: "sunny",
  1: "partly-cloudy", 2: "partly-cloudy",
  3: "overcast",
  45: "fog", 48: "fog",
  51: "drizzle", 53: "drizzle", 55: "drizzle", 56: "drizzle", 57: "drizzle",
  61: "rain", 63: "rain", 65: "rain", 66: "rain", 67: "rain",
  80: "rain", 81: "rain", 82: "rain",
  71: "snow", 73: "snow", 75: "snow", 77: "snow", 85: "snow", 86: "snow",
  95: "storm", 96: "storm", 99: "storm"
};

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [unit, setUnit] = useState("C");
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const unitRef = useRef(unit);
  unitRef.current = unit;

  async function fetchWeather(lat, lon) {
    const isFahrenheit = unitRef.current === "F";
    const unitParams = isFahrenheit
      ? "&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch"
      : "&wind_speed_unit=kmh&temperature_unit=celsius&precipitation_unit=mm";

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m${unitParams}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Weather Response status: " + response.status);
      const data = await response.json();
      setWeather(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function getGeoData(cityName) {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);

    const encodedCity = encodeURIComponent(cityName.trim());
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=en&format=json`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Geo Response status: " + response.status);
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
      }

      const loc = data.results[0];
      setLocation(loc);
      await fetchWeather(loc.latitude, loc.longitude);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  // Load default city on mount
  useEffect(() => {
    getGeoData("Chennai");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-fetch weather when unit changes (skip initial render)
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (location) {
      setLoading(true);
      fetchWeather(location.latitude, location.longitude);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  return (
    <div className="wrapper">
      <Header unit={unit} setUnit={setUnit} />
      <main id="main" className="main">
        <Hero
          inputValue={inputValue}
          setInputValue={setInputValue}
          onSearch={() => getGeoData(inputValue)}
        />
        {loading && <p className="status-msg">Loading...</p>}
        {error && <p className="status-msg error-msg">Error: {error}</p>}
        {weather && location && (
          <div className="dashboard">
            <CurrentWeather
              location={location}
              current={weather.current}
              currentUnits={weather.current_units}
              weatherCodeMap={weatherCodeMap}
            />
            <DailyForecast
              daily={weather.daily}
              weatherCodeMap={weatherCodeMap}
            />
            <HourlyForecast
              hourly={weather.hourly}
              weatherCodeMap={weatherCodeMap}
            />
          </div>
        )}
      </main>
    </div>
  )
}