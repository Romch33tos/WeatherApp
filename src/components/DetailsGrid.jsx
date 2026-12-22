import { HPA_TO_MMHG, formatDayLength } from '../utils/weatherCodes.js';

export default function DetailsGrid({ weatherData }) {
  const now = new Date();
  const hourIndex = now.getHours();

  const hourly = weatherData?.hourly;
  const daily = weatherData?.daily;

  const humidity = hourly?.relativehumidity_2m?.[hourIndex] ?? 50;
  const wind = hourly?.windspeed_10m?.[hourIndex] ?? 3;
  const sp = hourly?.surface_pressure?.[hourIndex];
  const pressure = typeof sp === 'number' ? Math.round(sp * HPA_TO_MMHG) + ' мм' : '-- мм';

  let uv = null;
  if (daily && Array.isArray(daily.uv_index_max)) {
    uv = daily.uv_index_max[0];
  } else if (hourly && Array.isArray(hourly.uv_index)) {
    uv = hourly.uv_index[hourIndex];
  }

  let sunTime = '-- / --';
  let dayLength = '-- ч -- мин';

  if (daily && daily.sunrise && daily.sunset) {
    const srIso = daily.sunrise[0];
    const ssIso = daily.sunset[0];
    const sunrise = srIso?.slice(11, 16) || '--:--';
    const sunset = ssIso?.slice(11, 16) || '--:--';
    sunTime = `${sunrise} / ${sunset}`;
    dayLength = formatDayLength(srIso, ssIso);
  }

  return (
    <div className="details-grid">
      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-droplet" />
        </div>
        <div className="detail-info">
          <h4>Влажность</h4>
          <p>{humidity}%</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-wind" />
        </div>
        <div className="detail-info">
          <h4>Ветер</h4>
          <p>{wind} м/с</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-gauge-high" />
        </div>
        <div className="detail-info">
          <h4>Давление</h4>
          <p>{pressure}</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-sun" />
        </div>
        <div className="detail-info">
          <h4>УФ-индекс</h4>
          <p>{uv === null || uv === undefined ? '--' : uv}</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-moon" />
        </div>
        <div className="detail-info">
          <h4>Рассвет / Закат</h4>
          <p>{sunTime}</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-icon">
          <i className="fas fa-hourglass-half" />
        </div>
        <div className="detail-info">
          <h4>Долгота дня</h4>
          <p>{dayLength}</p>
        </div>
      </div>
    </div>
  );
}
