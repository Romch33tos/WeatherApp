import { WeatherIcon } from '../utils/weatherIcons.jsx';
import { weatherCodeToShortDesc } from '../utils/weatherCodes.js';

const DAY_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function findHourIndex(hourlyTimes, dateStr, hour) {
  const target = `${dateStr}T${String(hour).padStart(2, '0')}:00`;
  const idx = hourlyTimes.indexOf(target);
  if (idx !== -1) return idx;
  return hourlyTimes.findIndex(
    (t) => t.startsWith(dateStr) && parseInt(t.slice(11, 13), 10) === hour
  );
}

export default function DailyForecast({ daily, hourly, unit }) {
  if (!daily || !Array.isArray(daily.time)) return null;

  const formatTemp = (value) => {
    if (value === null || value === undefined) return '--';
    return unit === 'F' ? Math.round((value * 9) / 5 + 32) : Math.round(value);
  };

  const hourlyTimes = hourly?.time || [];
  const hourlyTemps = hourly?.temperature_2m || [];
  const hourlyCodes = hourly?.weathercode || [];

  const items = [];

  for (let i = 0; i < 5; i++) {
    const dateStr = daily.time[i];
    const date = new Date(dateStr);
    const dayName = DAY_NAMES[date.getDay()];
    const max = formatTemp(daily.temperature_2m_max?.[i]);
    const min = formatTemp(daily.temperature_2m_min?.[i]);
    const code = daily.weathercode?.[i] ?? 0;

    const nextDateStr = daily.time[i + 1] || dateStr;
    const partDefs = [
      { label: 'Утро', date: dateStr, hour: 9 },
      { label: 'День', date: dateStr, hour: 15 },
      { label: 'Вечер', date: dateStr, hour: 21 },
      { label: 'Ночь', date: nextDateStr, hour: 3 },
    ];

    items.push(
      <div className="daily-item" key={dateStr}>
        <div className="daily-head">
          <div className="daily-day">{dayName}</div>
          <div className="daily-icon">
            <WeatherIcon code={code} isNight={false} />
          </div>
          <div className="daily-temps">
            <span className="min-temp">{min}°</span>
            <span className="max-temp">{max}°</span>
          </div>
        </div>
        <div className="daily-parts">
          {partDefs.map((p) => {
            const idx = findHourIndex(hourlyTimes, p.date, p.hour);
            let pTemp = '--';
            let pCode = code;
            if (idx !== -1) {
              pTemp = formatTemp(hourlyTemps[idx]) + '°';
              pCode = hourlyCodes[idx] ?? code;
            }
            const pIsNight = p.hour === 3 || p.hour === 21;
            return (
              <div className="day-part" key={p.label}>
                <div className="day-part-label">{p.label}</div>
                <div className="day-part-icon">
                  <WeatherIcon code={pCode} isNight={pIsNight} />
                </div>
                <div className="day-part-desc">{weatherCodeToShortDesc(pCode)}</div>
                <div className="day-part-temp">{pTemp}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="section-title">
        <i className="fas fa-calendar-days" /> Прогноз на 5 дней
      </div>
      <div className="daily-list">{items}</div>
    </>
  );
}
