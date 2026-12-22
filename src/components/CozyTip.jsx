import { TipIcon } from '../utils/weatherIcons.jsx';
import { getCozyTip } from '../utils/weatherCodes.js';

export default function CozyTip({ weatherCode, isNight, tempC }) {
  return (
    <div className="cozy-tip">
      <div className="tip-icon">
        <TipIcon weatherCode={weatherCode} isNight={isNight} tempC={tempC} />
      </div>
      <span>{getCozyTip(weatherCode, isNight, tempC)}</span>
    </div>
  );
}
