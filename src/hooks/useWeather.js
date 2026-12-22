import { useCallback, useEffect, useRef, useState } from 'react';

const API_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const CACHE_TTL = 10 * 60 * 1000;
const FETCH_TIMEOUT = 10000;

const DEFAULT_CITY = {
  name: 'Кемерово',
  latitude: 55.3547,
  longitude: 86.0873,
};

function cacheKey(lat, lon) {
  return `${lat.toFixed(2)},${lon.toFixed(2)}`;
}

function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
  let finalSignal = controller.signal;

  if (options.signal) {
    const outer = options.signal;
    if (outer.aborted) controller.abort();
    else outer.addEventListener('abort', () => controller.abort(), { once: true });
  }

  return fetch(url, { ...options, signal: finalSignal }).finally(() => clearTimeout(timer));
}

export function useWeather() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState(DEFAULT_CITY.name);
  const [coords, setCoords] = useState({
    latitude: DEFAULT_CITY.latitude,
    longitude: DEFAULT_CITY.longitude,
  });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  const cacheRef = useRef(new Map());
  const weatherAbortRef = useRef(null);
  const geoAbortRef = useRef(null);
  const searchAbortRef = useRef(false);

  const getCached = useCallback((lat, lon) => {
    const key = cacheKey(lat, lon);
    const entry = cacheRef.current.get(key);
    if (!entry) return null;
    if (Date.now() - entry.ts > CACHE_TTL) {
      cacheRef.current.delete(key);
      return null;
    }
    return entry.data;
  }, []);

  const setCached = useCallback((lat, lon, data) => {
    cacheRef.current.set(cacheKey(lat, lon), { ts: Date.now(), data });
  }, []);

  const fetchWeather = useCallback(
    async (lat, lon, cityName, { useCache = true } = {}) => {
      const cached = useCache ? getCached(lat, lon) : null;

      if (cached) {
        setWeatherData(cached);
        setCoords({ latitude: lat, longitude: lon });
        if (cityName) setCity(cityName);
        setStatus('ready');
        setError(null);
        return;
      }

      if (weatherAbortRef.current) weatherAbortRef.current.abort();
      weatherAbortRef.current = new AbortController();

      setStatus('loading');
      setError(null);

      try {
        const params = new URLSearchParams({
          latitude: lat,
          longitude: lon,
          current: 'temperature_2m,weathercode,is_day,apparent_temperature',
          hourly: 'temperature_2m,relativehumidity_2m,windspeed_10m,weathercode,surface_pressure',
          daily: 'temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset,uv_index_max',
          timezone: 'auto',
          forecast_days: '6',
        });

        const res = await fetchWithTimeout(`${API_URL}?${params.toString()}`, {
          signal: weatherAbortRef.current.signal,
        });

        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();

        if (data.current && !data.current_weather) {
          data.current_weather = {
            temperature: data.current.temperature_2m,
            weathercode: data.current.weathercode,
            is_day: data.current.is_day,
            apparent_temperature: data.current.apparent_temperature,
          };
        }

        setCached(lat, lon, data);
        setWeatherData(data);
        setCoords({ latitude: lat, longitude: lon });
        if (cityName) setCity(cityName);
        setStatus('ready');
      } catch (e) {
        if (e.name === 'AbortError') return;
        console.error('Ошибка загрузки погоды:', e);
        setError('Не удалось загрузить :(');
        setStatus('error');
      }
    },
    [getCached, setCached]
  );

  const searchCity = useCallback(
    async (query) => {
      const trimmed = (query || '').trim();
      if (!trimmed) return;

      if (geoAbortRef.current) geoAbortRef.current.abort();
      geoAbortRef.current = new AbortController();

      setStatus('loading');
      setError(null);

      try {
        const res = await fetchWithTimeout(
          `${GEO_URL}?name=${encodeURIComponent(trimmed)}&count=1&language=ru`,
          { signal: geoAbortRef.current.signal }
        );

        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();

        if (data.results && data.results.length > 0) {
          const { latitude, longitude, name } = data.results[0];
          await fetchWeather(latitude, longitude, name);
        } else {
          setError('Город не найден :(');
          setStatus('error');
        }
      } catch (e) {
        if (e.name === 'AbortError') return;
        console.error(e);
        setError('Ошибка поиска :(');
        setStatus('error');
      }
    },
    [fetchWeather]
  );

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Геолокация не поддерживается');
      setStatus('error');
      return;
    }

    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchWeather(latitude, longitude, 'Моё местоположение');
      },
      () => {
        setError('Не удалось определить местоположение');
        setStatus('error');
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  }, [fetchWeather]);

  useEffect(() => {
    fetchWeather(DEFAULT_CITY.latitude, DEFAULT_CITY.longitude, DEFAULT_CITY.name, {
      useCache: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (weatherAbortRef.current) weatherAbortRef.current.abort();
      if (geoAbortRef.current) geoAbortRef.current.abort();
    };
  }, []);

  return {
    weatherData,
    city,
    coords,
    status,
    error,
    fetchWeather,
    searchCity,
    detectLocation,
    searchAbortRef,
  };
}
