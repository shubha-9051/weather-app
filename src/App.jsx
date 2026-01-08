
import React, { useState } from 'react';
import SearchInput from './components/SearchInput';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';

function App() {
    const [weatherData, setWeatherData] = useState(null);
    const [forecastData, setForecastData] = useState(null);
    const [city, setCity] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = async (cityName) => {
        setLoading(true);
        setError(null);
        try {
            // 1. Get Coordinates
            const geoResp = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
            );
            const geoData = await geoResp.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found');
            }

            const { latitude, longitude, name } = geoData.results[0];
            setCity(name);

            // 2. Get Weather
            const weatherResp = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
            );
            const weatherResult = await weatherResp.json();

            setWeatherData(weatherResult.current_weather);
            setForecastData(weatherResult.daily);
        } catch (err) {
            setError(err.message);
            setWeatherData(null);
            setForecastData(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="weather-header">
                <h1>Weather App v2.0</h1>
                <p>Check the weather in your city</p>
            </div>

            <SearchInput onSearch={fetchWeather} />

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: '#ff6b6b' }}>Error: {error}</p>}

            {weatherData && (
                <>
                    <CurrentWeather data={weatherData} city={city} />
                    <Forecast daily={forecastData} />
                </>
            )}
        </div>
    );
}

export default App;
