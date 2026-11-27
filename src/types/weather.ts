export type GeocodingResult = {
  name: string
  latitude: number
  longitude: number
  country_code: string
  timezone: string
}

export type GeocodingResponse = {
  results?: GeocodingResult[]
}

export type CurrentWeather = {
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  wind_speed_10m: number
  wind_direction_10m: number
  precipitation_probability: number
  precipitation: number
  weather_code: number
}

export type CurrentWeatherUnits = {
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  is_day: string
  wind_speed_10m: string
  wind_direction_10m: string
  precipitation_probability: string
  precipitation: string
  weather_code: string
}

export type WeatherResult = {
  current: CurrentWeather
  current_units: CurrentWeatherUnits
}

export type WeatherResponse = {
  current?: Partial<CurrentWeather>
  current_units?: Partial<CurrentWeatherUnits>
}

export type CombinedWeatherData = GeocodingResult & {
  current: CurrentWeather
  current_units: CurrentWeatherUnits
}
