
import React from 'react';

function Forecast({ daily }) {
    if (!daily) return null;

    return (
        <div className="glass-card" style={{ marginTop: '1rem' }}>
            <h3>5-Day Forecast</h3>
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
                {daily.time.slice(0, 5).map((date, index) => (
                    <div key={date} style={{ textAlign: 'center' }}>
                        <p style={{ opacity: 0.8 }}>{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                        <div style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>
                            {/* Simple logic to guess icon or just show generic */}
                            ⛅
                        </div>
                        <p>{Math.round(daily.temperature_2m_max[index])}° / {Math.round(daily.temperature_2m_min[index])}°</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Forecast;
