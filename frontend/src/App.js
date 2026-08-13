import { useCallback, useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import StatusMessage from './components/StatusMessage';
import WeatherCard from './components/WeatherCard';
import WindSpeedCard from './components/WindSpeedCard';
import { fetchWeather, searchCity } from './services/weatherApi';
import './App.css';

const DEFAULT_CITY = {
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  country: 'United Kingdom',
};

export default function App() {
  const [location, setLocation] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activePage, setActivePage] = useState('weather');

  const loadWeather = useCallback(async (place) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchWeather(place.latitude, place.longitude);
      setLocation(place);
      setWeather(data);
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      loadWeather(DEFAULT_CITY);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => loadWeather({ name: 'Your location', latitude: coords.latitude, longitude: coords.longitude }),
      () => loadWeather(DEFAULT_CITY),
      { timeout: 7000 },
    );
  }, [loadWeather]);

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');

    try {
      const place = await searchCity(city);
      await loadWeather(place);
    } catch (requestError) {
      setLoading(false);
      setError(requestError.message || 'Something went wrong.');
    }
  };

  return (
    <main className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <div className="brand-mark">W</div>
          <div>
            <h1>Weatherly</h1>
            <p>Simple weather, wherever you are.</p>
          </div>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        <nav className="page-nav" aria-label="Weather views">
          <button className={activePage === 'weather' ? 'active' : ''} onClick={() => setActivePage('weather')}>
            Current weather
          </button>
          <button className={activePage === 'wind' ? 'active' : ''} onClick={() => setActivePage('wind')}>
            Wind speed
          </button>
        </nav>

        {error && <StatusMessage error={error} />}
        {loading && !weather && <StatusMessage>Getting the latest forecast...</StatusMessage>}
        {weather && !error && (
          activePage === 'weather'
            ? <WeatherCard location={location} weather={weather} />
            : <WindSpeedCard location={location} weather={weather} />
        )}

        <footer>
          Powered by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>
        </footer>
      </div>
    </main>
  );
}
