import { useEffect, useRef } from 'react';

export default function TopBar({
  cityInput,
  onCityInputChange,
  onSearch,
  onGeo,
  isSearching,
  isLocating,
  unit,
  onToggleUnit,
  isNight,
  onToggleTheme,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = cityInput;
    }
  }, [cityInput]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSearch(cityInput);
    }
  };

  return (
    <div className="top-bar">
      <div className="search-wrapper">
        <i className="fas fa-search" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Введите город..."
          aria-label="Город"
          autoComplete="off"
          defaultValue={cityInput}
          onChange={(e) => onCityInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          aria-label="Найти город"
          disabled={isSearching}
          onClick={() => onSearch(cityInput)}
        >
          Найти
        </button>
      </div>

      <button
        type="button"
        className="geo-btn"
        title="Определить местоположение"
        aria-label="Определить местоположение"
        disabled={isLocating}
        onClick={onGeo}
      >
        <i className="fas fa-location-dot" />
      </button>

      <button
        type="button"
        className="unit-toggle"
        aria-label="Переключить единицы температуры"
        onClick={onToggleUnit}
      >
        {unit === 'C' ? '°C / °F' : '°F / °C'}
      </button>

      <button
        type="button"
        className="theme-toggle"
        aria-label="Переключить тему"
        onClick={onToggleTheme}
      >
        {isNight ? (
          <>
            <i className="fas fa-sun" /> День
          </>
        ) : (
          <>
            <i className="fas fa-moon" /> Ночь
          </>
        )}
      </button>
    </div>
  );
}
