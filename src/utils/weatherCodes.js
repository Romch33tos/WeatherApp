export const HPA_TO_MMHG = 0.75006;

export function weatherCodeToDesc(code) {
  const map = {
    0: 'Ясно', 1: 'Преимущественно ясно', 2: 'Переменная облачность', 3: 'Пасмурно',
    45: 'Туман', 48: 'Туман с изморозью',
    51: 'Морось', 53: 'Морось', 55: 'Морось',
    56: 'Ледяная морось', 57: 'Ледяная морось',
    61: 'Дождь', 63: 'Дождь', 65: 'Сильный дождь',
    66: 'Ледяной дождь', 67: 'Ледяной дождь',
    71: 'Снег', 73: 'Снег', 75: 'Сильный снег', 77: 'Снежные зёрна',
    80: 'Ливень', 81: 'Ливень', 82: 'Сильный ливень',
    85: 'Снегопад', 86: 'Сильный снегопад',
    95: 'Гроза', 96: 'Гроза с градом', 99: 'Гроза с градом'
  };
  const raw = map[code] || 'Облачно';
  const parts = raw.split(' ');
  parts[0] = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
  for (let i = 1; i < parts.length; i++) parts[i] = parts[i].toLowerCase();
  return parts.join(' ');
}

export function weatherCodeToShortDesc(code) {
  if (code === 0) return 'Ясно';
  if (code === 1) return 'Ясно';
  if (code === 2) return 'Облачно';
  if (code === 3) return 'Пасмурно';
  if (code === 45 || code === 48) return 'Туман';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Дождь';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Снег';
  if (code >= 95) return 'Гроза';
  return 'Облачно';
}

export function getCozyTip(weatherCode, isNight, tempC) {
  if (weatherCode >= 95) return 'Гроза! Лучше остаться дома, заварить чай и посмотреть любимый фильм ⛈️';
  if ((weatherCode >= 71 && weatherCode <= 77) || weatherCode === 85 || weatherCode === 86) {
    return tempC <= -10
      ? 'Снег и мороз – одевайся потеплее, варежки и шарф обязательны ⛄'
      : 'На улице снег – надень тёплые варежки и слепи снеговика ⛄';
  }
  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    return 'Дождик! Возьми любимый зонтик и завари горячий какао ☕';
  }
  if (weatherCode === 45 || weatherCode === 48) {
    return 'Туман – будь внимателен на дороге, а дома зажги тёплый свет 🌫️';
  }
  if (weatherCode === 3) {
    return tempC < 0
      ? 'Пасмурно и морозно – согрейся горячим чаем и надень шапку ☕'
      : 'Пасмурно, но это не повод грустить – согрейся горячим чаем ☕';
  }
  if (isNight) {
    return tempC < 5
      ? 'Ночь и прохладно – укутайся в плед и зажги гирлянду ✨'
      : 'Укутайся в плед и зажги гирлянду ✨';
  }
  if (tempC <= -15) return 'Мороз крепчает – шапка, шарф и тёплые перчатки обязательны 🧣';
  if (tempC <= -5) return 'На улице морозно – оденься потеплее и не забудь варежки 🧤';
  if (tempC < 5) return 'Солнечно, но прохладно – тёплый свитер и горячий чай согреют 🍵';
  if (tempC < 15) return 'Свежо – куртка и любимый шарф придутся кстати 🧥';
  if (tempC < 22) return 'Приятная прохлада – идеально для прогулки в лёгкой куртке 🍃';
  if (tempC < 28) return 'Тепло и уютно – отличный день для прогулки и мороженого 🍦';
  if (tempC < 34) return 'Жарко! Не забудь головной убор и водичку 💧';
  return 'Очень жарко – лучше остаться в тени с холодным лимонадом 🍹';
}

export function formatDayLength(sunriseIso, sunsetIso) {
  if (!sunriseIso || !sunsetIso) return '-- ч -- мин';
  const sr = new Date(sunriseIso);
  const ss = new Date(sunsetIso);
  if (isNaN(sr) || isNaN(ss)) return '-- ч -- мин';
  let diffMin = Math.round((ss - sr) / 60000);
  if (diffMin < 0) diffMin += 24 * 60;
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  return `${h} ч ${m} мин`;
}
