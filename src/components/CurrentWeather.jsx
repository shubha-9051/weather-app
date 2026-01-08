
import React from 'react';

function CurrentWeather({ data, city }) {
    if (!data) return null;

    const { temperature, windspeed, weathercode } = data;

    // Simple mapping for weather codes
    const getWeatherDescription = (code) => {
        if (code === 0) return 'Clear Sky ☀️';
        if (code >= 1 && code <= 3) return 'Partly Cloudy ⛅';
        if (code >= 45 && code <= 48) return 'Foggy 🌫️';
        if (code >= 51 && code <= 67) return 'Rainy 🌧️';
        if (code >= 71 && code <= 77) return 'Snowy ❄️';
        if (code >= 80 && code <= 82) return 'Rain Showers 🌦️';
        if (code >= 95 && code <= 99) return 'Thunderstorm ⛈️';
        return 'Unknown';
    };

    return (
        <div className="glass-card">
            <h2>{city}</h2>
            <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '1rem 0' }}>
                {Math.round(temperature)}°C
            </div>
            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                {getWeatherDescription(weathercode)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', opacity: 0.8 }}>
                <div>
                    <span>Wind</span>
                    <br />
                    <strong>{windspeed} km/h</strong>
                </div>
                {/* Add more details if available */}
            </div>
        </div>
    );
}

export default CurrentWeather;
