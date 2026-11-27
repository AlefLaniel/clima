import type {
  CombinedWeatherData,
  CurrentWeather,
  CurrentWeatherUnits,
  GeocodingResponse,
  GeocodingResult,
  WeatherResponse,
  WeatherResult,
} from '../types/weather'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isValidCoordinates(latitude: unknown, longitude: unknown): boolean {
  return (
    isFiniteNumber(latitude) &&
    isFiniteNumber(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  )
}

export async function searchCity(cityName: string): Promise<GeocodingResult | null> {
  if (typeof cityName !== 'string' || cityName.trim() === '') {
    return null
  }

  const params = new URLSearchParams({
    name: cityName.trim(),
    count: '1',
    language: 'pt',
    format: 'json',
  })

  try {
    const response = await fetch(`${GEOCODING_URL}?${params.toString()}`)
    if (!response.ok) {
      return null
    }

    const data: unknown = await response.json()
    if (!isRecord(data)) {
      return null
    }

    const geocoding = data as GeocodingResponse
    const result = geocoding.results?.[0]
    if (
      !result ||
      typeof result.name !== 'string' ||
      result.name.trim() === '' ||
      !isValidCoordinates(result.latitude, result.longitude) ||
      typeof result.country_code !== 'string' ||
      result.country_code.trim() === '' ||
      typeof result.timezone !== 'string' ||
      result.timezone.trim() === ''
    ) {
      return null
    }

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country_code: result.country_code,
      timezone: result.timezone,
    }
  } catch {
    return null
  }
}

function isValidCurrentWeather(current: unknown): current is CurrentWeather {
  if (!isRecord(current)) {
    return false
  }

  const requiredFields: (keyof CurrentWeather)[] = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'wind_speed_10m',
    'wind_direction_10m',
    'precipitation_probability',
    'precipitation',
    'weather_code',
  ]

  return requiredFields.every((field) => isFiniteNumber(current[field]))
}

function isValidCurrentWeatherUnits(units: unknown): units is CurrentWeatherUnits {
  if (!isRecord(units)) {
    return false
  }

  const requiredFields: (keyof CurrentWeatherUnits)[] = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'wind_speed_10m',
    'wind_direction_10m',
    'precipitation_probability',
    'precipitation',
    'weather_code',
  ]

  return requiredFields.every(
    (field) => typeof units[field] === 'string' && units[field].trim() !== '',
  )
}

export async function getWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<WeatherResult | null> {
  if (
    !isValidCoordinates(latitude, longitude) ||
    typeof timezone !== 'string' ||
    timezone.trim() === ''
  ) {
    return null
  }

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'precipitation_probability,temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,precipitation,weather_code',
    timezone: timezone.trim(),
  })

  try {
    const response = await fetch(`${FORECAST_URL}?${params.toString()}`)
    if (!response.ok) {
      return null
    }

    const data: unknown = await response.json()
    if (!isRecord(data)) {
      return null
    }

    const weather = data as WeatherResponse
    if (
      !isValidCurrentWeather(weather.current) ||
      !isValidCurrentWeatherUnits(weather.current_units)
    ) {
      return null
    }

    return {
      current: weather.current,
      current_units: weather.current_units,
    }
  } catch {
    return null
  }
}

export async function searchWeather(
  cityName: string,
): Promise<CombinedWeatherData | null> {
  const city = await searchCity(cityName)
  if (!city) {
    return null
  }

  const weather = await getWeather(city.latitude, city.longitude, city.timezone)
  if (!weather) {
    return null
  }

  return {
    ...city,
    current: weather.current,
    current_units: weather.current_units,
  }
}
