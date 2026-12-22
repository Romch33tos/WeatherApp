import { useEffect, useMemo, useState } from 'react';
import TopBar from './components/TopBar.jsx';
import QuickCities from './components/QuickCities.jsx';
import MainCard from './components/MainCard.jsx';
import CozyTip from './components/CozyTip.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import DetailsGrid from './components/DetailsGrid.jsx';
import { useWeather } from './hooks/useWeather.js';

function getBackground(weatherCode, isNight) {
  if (isNight) return 'linear-gradient(145deg, #111a33 0%, #26365e 100%)';
  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    return 'linear-gradient(145deg, #b3c2d4 0%, #d6e0ea 100%)';
  }
  if (weatherCode >= 71 && weatherCode <= 77) {
    return 'linear-gradient(145deg, #d4e2f0 0%, #eef4fa 100%)';
  }
  return 'linear-gradient(145deg, #b9d9ee 0%, #c3e6d9 100%)';
}

export default function App() {
  const { weatherData, city, status, error, searchCity, detectLocation } = useWeather();

  const [cityInput, setCityInput] = useState('Кемерово');
  const [unit, setUnit] = useState('C');
  const [isNightTheme, setIsNightTheme] = useState(false);

  const current = weatherData?.current_weather;
  const currentTempC = current?.temperature ?? 0;
  const currentWeatherCode = current?.weathercode ?? 0;
  const currentIsNight = current?.is_day === 0;
  const currentFeelsC =
    typeof current?.apparent_temperature === 'number'
      ? current.apparent_temperature
      : weatherData?.hourly?.apparent_temperature?.[new Date().getHours()] ?? null;

  const nightNow = isNightTheme || currentIsNight;

  useEffect(() => {
    document.body.classList.toggle('night', nightNow);
    document.body.style.background = getBackground(currentWeatherCode, nightNow);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', nightNow ? '#111a33' : '#b9d9ee');
    }
  }, [nightNow, currentWeatherCode]);

  const handleSearch = (query) => {
    searchCity(query);
  };

  const handleSelectCity = (name) => {
    setCityInput(name);
    searchCity(name);
  };

  const handleToggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  };

  const handleToggleTheme = () => {
    setIsNightTheme((prev) => !prev);
  };

  const isSearching = status === 'loading';
  const isLocating = status === 'locating';

  const weatherDesc = useMemo(() => {
    if (status === 'error') return error || 'Ошибка';
    if (!weatherData) return 'Загрузка...';
    return null;
  }, [status, error, weatherData]);

  if (!weatherData && status === 'loading') {
    return (
      <div className="app-container">
        <TopBar
          cityInput={cityInput}
          onCityInputChange={setCityInput}
          onSearch={handleSearch}
          onGeo={detectLocation}
          isSearching={isSearching}
          isLocating={isLocating}
          unit={unit}
          onToggleUnit={handleToggleUnit}
          isNight={isNightTheme}
          onToggleTheme={handleToggleTheme}
        />
        <QuickCities onSelect={handleSelectCity} />
        <div className="main-card">
          <div className="weather-left">
            <div className="city-name">{cityInput || city}</div>
            <div className="temp-big">
              --<span className="temp-unit">°{unit}</span>
            </div>
            <div className="feels-like">Ощущается как --°</div>
            <div className="weather-desc">Загрузка...</div>
          </div>
          <div className="mascot-area" />
        </div>
      </div>
    );
  }

  if (status === 'error' && !weatherData) {
    return (
      <div className="app-container">
        <TopBar
          cityInput={cityInput}
          onCityInputChange={setCityInput}
          onSearch={handleSearch}
          onGeo={detectLocation}
          isSearching={isSearching}
          isLocating={isLocating}
          unit={unit}
          onToggleUnit={handleToggleUnit}
          isNight={isNightTheme}
          onToggleTheme={handleToggleTheme}
        />
        <QuickCities onSelect={handleSelectCity} />
        <div className="main-card">
          <div className="weather-left">
            <div className="city-name">{cityInput || city}</div>
            <div className="weather-desc">{error || 'Не удалось загрузить :('}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <TopBar
        cityInput={cityInput}
        onCityInputChange={setCityInput}
        onSearch={handleSearch}
        onGeo={detectLocation}
        isSearching={isSearching}
        isLocating={isLocating}
        unit={unit}
        onToggleUnit={handleToggleUnit}
        isNight={isNightTheme}
        onToggleTheme={handleToggleTheme}
      />

      <QuickCities onSelect={handleSelectCity} />

      <MainCard
        city={city}
        tempC={currentTempC}
        feelsC={currentFeelsC}
        weatherCode={currentWeatherCode}
        isNight={nightNow}
        unit={unit}
      />

      <CozyTip
        weatherCode={currentWeatherCode}
        isNight={nightNow}
        tempC={currentTempC}
      />

      <HourlyForecast hourly={weatherData?.hourly} unit={unit} />

      <DailyForecast
        daily={weatherData?.daily}
        hourly={weatherData?.hourly}
        unit={unit}
      />

      <DetailsGrid weatherData={weatherData} />

      {weatherDesc && (
        <div className="weather-desc" style={{ textAlign: 'center', opacity: 0.8 }}>
          {weatherDesc}
        </div>
      )}
    </div>
  );
}
