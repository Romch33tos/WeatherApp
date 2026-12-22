const CITIES = ['Кемерово', 'Новокузнецк', 'Москва', 'Санкт-Петербург'];

export default function QuickCities({ onSelect }) {
  return (
    <div className="quick-cities">
      <span>Быстрый выбор:</span>
      {CITIES.map((city) => (
        <button
          key={city}
          type="button"
          className="city-chip"
          onClick={() => onSelect(city)}
        >
          {city}
        </button>
      ))}
    </div>
  );
}
