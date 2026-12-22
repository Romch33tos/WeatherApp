import { WeatherIcon } from '../utils/weatherIcons.jsx';

export default function HourlyForecast({ hourly, unit }) {
  if (!hourly || !Array.isArray(hourly.time)) return null;

  const formatTemp = (value) => {
    if (value === null || value === undefined) return '--';
    return unit === 'F' ? Math.round((value * 9) / 5 + 32) : Math.round(value);
  };

  const now = new Date();
  const baseHour = now.getHours();

  const items = [];
  for (let i = 0; i < 24; i++) {
    const idx = (baseHour + i) % 24;
    const temp = formatTemp(hourly.temperature_2m?.[idx]);
    const code = hourly.weathercode?.[idx] ?? 0;
    const hour = (baseHour + i) % 24;
    const timeStr = hour.toString().padStart(2, '0') + ':00';
    const hourIsNight = hour >= 21 || hour <= 5;

    items.push(
      <div className="hour-card" key={i}>
        <div className="hour-time">{timeStr}</div>
        <div className="hour-icon">
          <WeatherIcon code={code} isNight={hourIsNight} />
        </div>
        <div className="hour-temp">{temp}°</div>
      </div>
    );
  }

  return (
    <>
      <div className="section-title">
        <i className="fas fa-clock" /> Почасовой прогноз
      </div>
      <div className="hourly-scroll">{items}</div>
    </>
  );
}
