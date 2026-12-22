export function WeatherIcon({ code, isNight, className }) {
  const stroke = isNight ? '#7C8DB8' : '#8FA8C4';
  const cloudFill = isNight ? '#3A4A72' : '#D6E2EE';
  const cloudFill2 = isNight ? '#46588A' : '#E8F2FC';

  let content;

  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    content = (
      <>
        <ellipse cx="16" cy="18" rx="10" ry="5" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <circle cx="11" cy="16" r="4.5" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <circle cx="17" cy="14" r="5.5" fill={cloudFill2} stroke={stroke} strokeWidth="1.2" />
        <circle cx="22" cy="16" r="4" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <g stroke="#3B82F6" strokeWidth="1.4" strokeLinecap="round">
          <g transform="translate(11,26)"><line x1="0" y1="-3" x2="0" y2="3" /><line x1="-2.6" y1="-1.5" x2="2.6" y2="1.5" /><line x1="-2.6" y1="1.5" x2="2.6" y2="-1.5" /></g>
          <g transform="translate(16,28)"><line x1="0" y1="-3" x2="0" y2="3" /><line x1="-2.6" y1="-1.5" x2="2.6" y2="1.5" /><line x1="-2.6" y1="1.5" x2="2.6" y2="-1.5" /></g>
          <g transform="translate(21,26)"><line x1="0" y1="-3" x2="0" y2="3" /><line x1="-2.6" y1="-1.5" x2="2.6" y2="1.5" /><line x1="-2.6" y1="1.5" x2="2.6" y2="-1.5" /></g>
        </g>
      </>
    );
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    content = (
      <>
        <ellipse cx="16" cy="18" rx="10" ry="5" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <circle cx="11" cy="16" r="4.5" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <circle cx="17" cy="14" r="5.5" fill={cloudFill2} stroke={stroke} strokeWidth="1.2" />
        <circle cx="22" cy="16" r="4" fill={cloudFill} stroke={stroke} strokeWidth="1.2" />
        <g stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round">
          <line x1="11" y1="24" x2="9" y2="30" />
          <line x1="16" y1="25" x2="14" y2="31" />
          <line x1="21" y1="24" x2="19" y2="30" />
        </g>
      </>
    );
  } else if (code >= 95) {
    content = (
      <>
        <ellipse cx="16" cy="16" rx="10" ry="5" fill={isNight ? '#4A5680' : '#8E9BB5'} stroke={isNight ? '#7C8DB8' : '#5C6A85'} strokeWidth="1.2" />
        <circle cx="11" cy="14" r="4.5" fill={isNight ? '#4A5680' : '#8E9BB5'} stroke={isNight ? '#7C8DB8' : '#5C6A85'} strokeWidth="1.2" />
        <circle cx="17" cy="12" r="5.5" fill={isNight ? '#586492' : '#9DA9C2'} stroke={isNight ? '#7C8DB8' : '#5C6A85'} strokeWidth="1.2" />
        <circle cx="22" cy="14" r="4" fill={isNight ? '#4A5680' : '#8E9BB5'} stroke={isNight ? '#7C8DB8' : '#5C6A85'} strokeWidth="1.2" />
        <path d="M17 20 L13 27 L17 27 L14 32 L22 25 L18 25 L21 20 Z" fill="#FFD93D" stroke="#E8A53A" strokeWidth="1" strokeLinejoin="round" />
      </>
    );
  } else if (code === 45 || code === 48) {
    content = (
      <>
        <ellipse cx="16" cy="14" rx="10" ry="5" fill={isNight ? '#3A4A72' : '#D6DEE8'} stroke={stroke} strokeWidth="1.2" />
        <circle cx="11" cy="12" r="4.5" fill={isNight ? '#3A4A72' : '#D6DEE8'} stroke={stroke} strokeWidth="1.2" />
        <circle cx="17" cy="10" r="5.5" fill={isNight ? '#46588A' : '#E2E8F0'} stroke={stroke} strokeWidth="1.2" />
        <circle cx="22" cy="12" r="4" fill={isNight ? '#3A4A72' : '#D6DEE8'} stroke={stroke} strokeWidth="1.2" />
        <g stroke={isNight ? '#B9C7DE' : '#8A99AD'} strokeWidth="1.6" strokeLinecap="round">
          <line x1="7" y1="21" x2="25" y2="21" />
          <line x1="9" y1="25" x2="23" y2="25" />
          <line x1="11" y1="29" x2="21" y2="29" />
        </g>
      </>
    );
  } else if (code === 3) {
    content = (
      <>
        <ellipse cx="16" cy="18" rx="10" ry="5" fill={isNight ? '#4A5A82' : '#C3CEDC'} stroke={isNight ? '#7C8DB8' : '#8A99AD'} strokeWidth="1.2" />
        <circle cx="11" cy="16" r="4.5" fill={isNight ? '#4A5A82' : '#C3CEDC'} stroke={isNight ? '#7C8DB8' : '#8A99AD'} strokeWidth="1.2" />
        <circle cx="17" cy="14" r="5.5" fill={isNight ? '#586A96' : '#D2DBE6'} stroke={isNight ? '#7C8DB8' : '#8A99AD'} strokeWidth="1.2" />
        <circle cx="22" cy="16" r="4" fill={isNight ? '#4A5A82' : '#C3CEDC'} stroke={isNight ? '#7C8DB8' : '#8A99AD'} strokeWidth="1.2" />
      </>
    );
  } else if (isNight) {
    content = (
      <>
        <circle cx="16" cy="16" r="9" fill="#FDE68A" stroke="#D9A83A" strokeWidth="1.2" />
        <circle cx="19" cy="14" r="8" fill="#24335c" />
        <circle cx="9" cy="8" r="1.2" fill="#FDE68A" />
        <circle cx="25" cy="9" r="1" fill="#FDE68A" />
        <circle cx="8" cy="22" r="1" fill="#FDE68A" />
        <circle cx="24" cy="24" r="1.3" fill="#FDE68A" />
      </>
    );
  } else if (code === 1 || code === 2) {
    content = (
      <>
        <circle cx="22" cy="11" r="6" fill="#FFD93D" stroke="#F0A93A" strokeWidth="1.2" />
        <g stroke="#F0A93A" strokeWidth="1.6" strokeLinecap="round">
          <line x1="22" y1="2" x2="22" y2="4" /><line x1="31" y1="11" x2="29" y2="11" />
          <line x1="28" y1="5" x2="26.5" y2="6.5" /><line x1="28" y1="17" x2="26.5" y2="15.5" />
        </g>
        <ellipse cx="13" cy="20" rx="9" ry="5" fill="#E8F2FC" stroke={stroke} strokeWidth="1.2" />
        <circle cx="9" cy="18" r="4.5" fill="#E8F2FC" stroke={stroke} strokeWidth="1.2" />
        <circle cx="14" cy="16" r="5.5" fill="#F2F8FF" stroke={stroke} strokeWidth="1.2" />
        <circle cx="19" cy="18" r="4" fill="#E8F2FC" stroke={stroke} strokeWidth="1.2" />
      </>
    );
  } else {
    content = (
      <>
        <g stroke="#F0A93A" strokeWidth="2" strokeLinecap="round">
          <line x1="16" y1="2" x2="16" y2="6" /><line x1="16" y1="26" x2="16" y2="30" />
          <line x1="2" y1="16" x2="6" y2="16" /><line x1="26" y1="16" x2="30" y2="16" />
          <line x1="6" y1="6" x2="9" y2="9" /><line x1="23" y1="23" x2="26" y2="26" />
          <line x1="26" y1="6" x2="23" y2="9" /><line x1="9" y1="23" x2="6" y2="26" />
        </g>
        <circle cx="16" cy="16" r="8" fill="#FFD93D" stroke="#F0A93A" strokeWidth="1.5" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className={className}>
      {content}
    </svg>
  );
}

export function Mascot({ weatherCode, isNight }) {
  let content;

  if ((weatherCode >= 71 && weatherCode <= 77) || weatherCode === 85 || weatherCode === 86) {
    content = (
      <>
        <ellipse cx="60" cy="70" rx="34" ry="17" fill="#E8F2FC" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="40" cy="64" r="16" fill="#E8F2FC" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="62" cy="58" r="20" fill="#F2F8FF" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="82" cy="64" r="15" fill="#E8F2FC" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="50" cy="64" r="2.6" fill="#3A4A5E" />
        <circle cx="70" cy="64" r="2.6" fill="#3A4A5E" />
        <path d="M55 71 Q60 76 65 71" stroke="#3A4A5E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="44" cy="68" r="2" fill="#FFB7C5" opacity="0.8" />
        <circle cx="76" cy="68" r="2" fill="#FFB7C5" opacity="0.8" />
        <g stroke="#7FB8E8" strokeWidth="2.2" strokeLinecap="round">
          <g transform="translate(42,96)"><line x1="0" y1="-6" x2="0" y2="6" /><line x1="-5.2" y1="-3" x2="5.2" y2="3" /><line x1="-5.2" y1="3" x2="5.2" y2="-3" /></g>
          <g transform="translate(60,102)"><line x1="0" y1="-5" x2="0" y2="5" /><line x1="-4.3" y1="-2.5" x2="4.3" y2="2.5" /><line x1="-4.3" y1="2.5" x2="4.3" y2="-2.5" /></g>
          <g transform="translate(78,96)"><line x1="0" y1="-6" x2="0" y2="6" /><line x1="-5.2" y1="-3" x2="5.2" y2="3" /><line x1="-5.2" y1="3" x2="5.2" y2="-3" /></g>
        </g>
        <g fill="#BFE0FF">
          <circle cx="30" cy="88" r="1.8" /><circle cx="50" cy="108" r="1.8" />
          <circle cx="70" cy="108" r="1.8" /><circle cx="90" cy="88" r="1.8" />
        </g>
      </>
    );
  } else if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    content = (
      <>
        <ellipse cx="60" cy="70" rx="34" ry="18" fill="#C9D6E3" stroke="#8FA8C4" strokeWidth="2.5" />
        <circle cx="40" cy="64" r="16" fill="#C9D6E3" stroke="#8FA8C4" strokeWidth="2.5" />
        <circle cx="62" cy="58" r="20" fill="#D6E2EE" stroke="#8FA8C4" strokeWidth="2.5" />
        <circle cx="82" cy="64" r="15" fill="#C9D6E3" stroke="#8FA8C4" strokeWidth="2.5" />
        <circle cx="50" cy="64" r="2.6" fill="#2B3A4E" />
        <circle cx="70" cy="64" r="2.6" fill="#2B3A4E" />
        <path d="M55 71 Q60 76 65 71" stroke="#2B3A4E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="44" cy="68" r="2" fill="#FFB7C5" opacity="0.8" />
        <circle cx="76" cy="68" r="2" fill="#FFB7C5" opacity="0.8" />
        <g stroke="#5FA8E8" strokeWidth="2.6" strokeLinecap="round">
          <line x1="42" y1="88" x2="38" y2="102" />
          <line x1="56" y1="90" x2="52" y2="106" />
          <line x1="70" y1="88" x2="66" y2="102" />
          <line x1="84" y1="90" x2="80" y2="104" />
        </g>
      </>
    );
  } else if (weatherCode >= 95) {
    content = (
      <>
        <ellipse cx="60" cy="68" rx="34" ry="18" fill="#8E9BB5" stroke="#5C6A85" strokeWidth="2.5" />
        <circle cx="40" cy="62" r="16" fill="#8E9BB5" stroke="#5C6A85" strokeWidth="2.5" />
        <circle cx="62" cy="56" r="20" fill="#9DA9C2" stroke="#5C6A85" strokeWidth="2.5" />
        <circle cx="82" cy="62" r="15" fill="#8E9BB5" stroke="#5C6A85" strokeWidth="2.5" />
        <circle cx="50" cy="62" r="2.6" fill="#1E2A3A" />
        <circle cx="70" cy="62" r="2.6" fill="#1E2A3A" />
        <path d="M55 69 Q60 73 65 69" stroke="#1E2A3A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M64 78 L56 96 L64 96 L58 110 L74 90 L65 90 L72 78 Z" fill="#FFD93D" stroke="#E8A53A" strokeWidth="2" strokeLinejoin="round" />
      </>
    );
  } else if (weatherCode === 45 || weatherCode === 48) {
    content = (
      <>
        <ellipse cx="60" cy="62" rx="32" ry="16" fill="#D6DEE8" stroke="#9AA8BA" strokeWidth="2.5" />
        <circle cx="42" cy="57" r="14" fill="#D6DEE8" stroke="#9AA8BA" strokeWidth="2.5" />
        <circle cx="62" cy="52" r="17" fill="#E2E8F0" stroke="#9AA8BA" strokeWidth="2.5" />
        <circle cx="80" cy="57" r="13" fill="#D6DEE8" stroke="#9AA8BA" strokeWidth="2.5" />
        <path d="M46 58 Q50 55 54 58" stroke="#3A4A5E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M66 58 Q70 55 74 58" stroke="#3A4A5E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M54 66 Q60 69 66 66" stroke="#3A4A5E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <g stroke="#A9B6C7" strokeWidth="3" strokeLinecap="round" opacity="0.9">
          <line x1="24" y1="84" x2="96" y2="84" />
          <line x1="32" y1="92" x2="88" y2="92" />
          <line x1="40" y1="100" x2="80" y2="100" />
        </g>
      </>
    );
  } else if (weatherCode === 3) {
    content = (
      <>
        <ellipse cx="60" cy="68" rx="34" ry="18" fill="#C3CEDC" stroke="#8A99AD" strokeWidth="2.5" />
        <circle cx="40" cy="62" r="16" fill="#C3CEDC" stroke="#8A99AD" strokeWidth="2.5" />
        <circle cx="62" cy="56" r="20" fill="#D2DBE6" stroke="#8A99AD" strokeWidth="2.5" />
        <circle cx="82" cy="62" r="15" fill="#C3CEDC" stroke="#8A99AD" strokeWidth="2.5" />
        <circle cx="50" cy="62" r="2.6" fill="#2B3A4E" />
        <circle cx="70" cy="62" r="2.6" fill="#2B3A4E" />
        <path d="M54 73 Q60 68 66 73" stroke="#2B3A4E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="44" cy="66" r="2" fill="#C9A9B8" opacity="0.7" />
        <circle cx="76" cy="66" r="2" fill="#C9A9B8" opacity="0.7" />
      </>
    );
  } else if (isNight) {
    content = (
      <>
        <ellipse cx="60" cy="74" rx="32" ry="16" fill="#3A4A72" stroke="#7C8DB8" strokeWidth="2.5" />
        <circle cx="42" cy="68" r="15" fill="#3A4A72" stroke="#7C8DB8" strokeWidth="2.5" />
        <circle cx="62" cy="63" r="18" fill="#46588A" stroke="#7C8DB8" strokeWidth="2.5" />
        <circle cx="80" cy="68" r="14" fill="#3A4A72" stroke="#7C8DB8" strokeWidth="2.5" />
        <circle cx="52" cy="68" r="2.4" fill="#EEF3FB" />
        <circle cx="70" cy="68" r="2.4" fill="#EEF3FB" />
        <path d="M56 74 Q61 78 66 74" stroke="#EEF3FB" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="46" cy="72" r="1.8" fill="#FFB7C5" opacity="0.8" />
        <circle cx="76" cy="72" r="1.8" fill="#FFB7C5" opacity="0.8" />
        <circle cx="92" cy="30" r="11" fill="#FDE68A" />
        <circle cx="24" cy="34" r="1.8" fill="#FDE68A" />
        <circle cx="98" cy="52" r="1.4" fill="#FDE68A" />
        <circle cx="16" cy="56" r="1.4" fill="#FDE68A" />
      </>
    );
  } else if (weatherCode === 1 || weatherCode === 2) {
    content = (
      <>
        <circle cx="78" cy="42" r="18" fill="#FFD93D" stroke="#F0A93A" strokeWidth="2.5" />
        <g stroke="#F0A93A" strokeWidth="3" strokeLinecap="round">
          <line x1="78" y1="12" x2="78" y2="18" />
          <line x1="104" y1="42" x2="110" y2="42" />
          <line x1="98" y1="22" x2="102" y2="18" />
          <line x1="98" y1="62" x2="102" y2="66" />
        </g>
        <ellipse cx="52" cy="74" rx="30" ry="16" fill="#F2F8FF" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="34" cy="68" r="15" fill="#F2F8FF" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="54" cy="63" r="18" fill="#F2F8FF" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="72" cy="68" r="14" fill="#F2F8FF" stroke="#A9C7E8" strokeWidth="2.5" />
        <circle cx="44" cy="68" r="2.4" fill="#3A4A5E" />
        <circle cx="62" cy="68" r="2.4" fill="#3A4A5E" />
        <path d="M48 74 Q53 78 58 74" stroke="#3A4A5E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="38" cy="72" r="1.8" fill="#FFB7C5" opacity="0.8" />
        <circle cx="68" cy="72" r="1.8" fill="#FFB7C5" opacity="0.8" />
      </>
    );
  } else {
    content = (
      <>
        <g stroke="#F0A93A" strokeWidth="4" strokeLinecap="round">
          <line x1="60" y1="8" x2="60" y2="20" />
          <line x1="60" y1="100" x2="60" y2="112" />
          <line x1="8" y1="60" x2="20" y2="60" />
          <line x1="100" y1="60" x2="112" y2="60" />
          <line x1="23" y1="23" x2="32" y2="32" />
          <line x1="88" y1="88" x2="97" y2="97" />
          <line x1="97" y1="23" x2="88" y2="32" />
          <line x1="32" y1="88" x2="23" y2="97" />
        </g>
        <circle cx="60" cy="60" r="30" fill="#FFD93D" stroke="#F0A93A" strokeWidth="3" />
        <circle cx="50" cy="56" r="3" fill="#5A3E1A" />
        <circle cx="70" cy="56" r="3" fill="#5A3E1A" />
        <path d="M52 68 Q60 76 68 68" stroke="#5A3E1A" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <circle cx="42" cy="64" r="2.4" fill="#FFB7C5" opacity="0.9" />
        <circle cx="78" cy="64" r="2.4" fill="#FFB7C5" opacity="0.9" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="mascot-svg">
      {content}
    </svg>
  );
}

export function TipIcon({ weatherCode, isNight, tempC }) {
  let inner = null;
  let glass = '#FDE68A';
  let glassStroke = '#D9A83A';
  let glow = '#FFF4C2';

  if (weatherCode >= 95) {
    glass = '#C4B5FD'; glassStroke = '#8B7BD8'; glow = '#EDE9FE';
    inner = <path d="M50 28 L42 48 L50 48 L44 66 L60 42 L51 42 L58 28 Z" fill="#FFD93D" stroke="#E8A53A" strokeWidth="1.6" strokeLinejoin="round" />;
  } else if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    glass = '#93C5FD'; glassStroke = '#5B93D6'; glow = '#DBEAFE';
    inner = <path d="M50 30 C44 40 40 46 40 52 a10 10 0 0 0 20 0 c0-6-4-12-10-22z" fill="#3B82F6" stroke="#1E5FA8" strokeWidth="1.6" />;
  } else if ((weatherCode >= 71 && weatherCode <= 77) || weatherCode === 85 || weatherCode === 86) {
    glass = '#BFDBFE'; glassStroke = '#7EA6D8'; glow = '#EAF3FC';
    inner = (
      <g stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" transform="translate(50,50)">
        <line x1="0" y1="-12" x2="0" y2="12" />
        <line x1="-10.4" y1="-6" x2="10.4" y2="6" />
        <line x1="-10.4" y1="6" x2="10.4" y2="-6" />
      </g>
    );
  } else if (weatherCode === 45 || weatherCode === 48) {
    glass = '#CBD5E1'; glassStroke = '#8A99AD'; glow = '#F1F5F9';
    inner = (
      <g stroke="#64748B" strokeWidth="2.4" strokeLinecap="round">
        <line x1="34" y1="42" x2="66" y2="42" />
        <line x1="38" y1="50" x2="62" y2="50" />
        <line x1="42" y1="58" x2="58" y2="58" />
      </g>
    );
  } else if (weatherCode === 3) {
    glass = '#C3CEDC'; glassStroke = '#8A99AD'; glow = '#EEF2F7';
    inner = (
      <>
        <ellipse cx="50" cy="50" rx="18" ry="11" fill="#E2E8F0" stroke="#8A99AD" strokeWidth="1.6" />
        <circle cx="40" cy="46" r="9" fill="#E2E8F0" stroke="#8A99AD" strokeWidth="1.6" />
        <circle cx="54" cy="43" r="10" fill="#EEF2F7" stroke="#8A99AD" strokeWidth="1.6" />
        <circle cx="64" cy="46" r="8" fill="#E2E8F0" stroke="#8A99AD" strokeWidth="1.6" />
      </>
    );
  } else if (isNight) {
    glass = '#A5B4FC'; glassStroke = '#6D7FD1'; glow = '#E0E7FF';
    inner = (
      <>
        <circle cx="54" cy="48" r="12" fill="#FDE68A" stroke="#D9A83A" strokeWidth="1.6" />
        <circle cx="60" cy="44" r="10" fill="#A5B4FC" />
        <circle cx="38" cy="38" r="1.8" fill="#FDE68A" />
        <circle cx="64" cy="62" r="1.6" fill="#FDE68A" />
        <circle cx="40" cy="60" r="1.4" fill="#FDE68A" />
      </>
    );
  } else if (tempC <= -15 || tempC <= -5) {
    glass = '#BFDBFE'; glassStroke = '#7EA6D8'; glow = '#EAF3FC';
    inner = (
      <g stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" transform="translate(50,50)">
        <line x1="0" y1="-13" x2="0" y2="13" />
        <line x1="-11.3" y1="-6.5" x2="11.3" y2="6.5" />
        <line x1="-11.3" y1="6.5" x2="11.3" y2="-6.5" />
      </g>
    );
  } else if (tempC >= 30) {
    glass = '#FDBA74'; glassStroke = '#D98324'; glow = '#FFF1DC';
    inner = (
      <>
        <circle cx="50" cy="50" r="13" fill="#FFD93D" stroke="#E8A53A" strokeWidth="1.8" />
        <g stroke="#E8A53A" strokeWidth="2.2" strokeLinecap="round">
          <line x1="50" y1="28" x2="50" y2="33" />
          <line x1="50" y1="67" x2="50" y2="72" />
          <line x1="28" y1="50" x2="33" y2="50" />
          <line x1="67" y1="50" x2="72" y2="50" />
          <line x1="34" y1="34" x2="38" y2="38" />
          <line x1="62" y1="62" x2="66" y2="66" />
          <line x1="66" y1="34" x2="62" y2="38" />
          <line x1="38" y1="62" x2="34" y2="66" />
        </g>
      </>
    );
  } else {
    inner = (
      <>
        <circle cx="50" cy="50" r="13" fill="#FFD93D" stroke="#E8A53A" strokeWidth="1.8" />
        <g stroke="#E8A53A" strokeWidth="2.2" strokeLinecap="round">
          <line x1="50" y1="28" x2="50" y2="33" />
          <line x1="50" y1="67" x2="50" y2="72" />
          <line x1="28" y1="50" x2="33" y2="50" />
          <line x1="67" y1="50" x2="72" y2="50" />
          <line x1="34" y1="34" x2="38" y2="38" />
          <line x1="62" y1="62" x2="66" y2="66" />
          <line x1="66" y1="34" x2="62" y2="38" />
          <line x1="38" y1="62" x2="34" y2="66" />
        </g>
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="88" rx="22" ry="6" fill="#8B6B4A" opacity="0.85" />
      <rect x="38" y="78" width="24" height="10" rx="4" fill="#A8845C" />
      <circle cx="50" cy="50" r="34" fill={glass} stroke={glassStroke} strokeWidth="2.5" />
      <circle cx="50" cy="50" r="28" fill={glow} opacity="0.55" />
      {inner}
      <path d="M32 36 Q38 26 48 24" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85" />
      <circle cx="30" cy="44" r="2.5" fill="#FFFFFF" opacity="0.8" />
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="76" cy="28" r="1.6" />
        <circle cx="22" cy="34" r="1.3" />
        <circle cx="80" cy="64" r="1.2" />
      </g>
    </svg>
  );
}
