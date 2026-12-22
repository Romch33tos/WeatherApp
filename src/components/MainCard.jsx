import { Mascot } from '../utils/weatherIcons.jsx';
import { weatherCodeToDesc } from '../utils/weatherCodes.js';

export default function MainCard({ city, tempC, feelsC, weatherCode, isNight, unit }) {
  const formatTemp = (value) => {
    if (value === null || value === undefined) return '--';
    return unit === 'F' ? Math.round((value * 9) / 5 + 32) : Math.round(value);
  };

  return (
    <div className="main-card">
      <div className="weather-left">
        <div className="city-name">{city}</div>
        <div className="temp-big">
          {formatTemp(tempC)}
          <span className="temp-unit">°{unit}</span>
        </div>
        {feelsC !== null && feelsC !== undefined && (
          <div className="feels-like">
            Ощущается как {formatTemp(feelsC)}°{unit}
          </div>
        )}
        <div className="weather-desc">{weatherCodeToDesc(weatherCode)}</div>
      </div>
      <div className="mascot-area">
        <Mascot weatherCode={weatherCode} isNight={isNight} />
      </div>
    </div>
  );
}
