import './style.css'
import { searchWeather } from './services/openMeteo'
import type { CombinedWeatherData } from './types/weather'
import { getWeatherDescription } from './utils/weatherCode'
import { getWindDirection } from './utils/windDirection'

type WeatherUiState = 'empty' | 'loading' | 'result'

const form = document.querySelector<HTMLFormElement>('#search-form')
const input = document.querySelector<HTMLInputElement>('#city-input')
const button = document.querySelector<HTMLButtonElement>('#search-button')
const emptyState = document.querySelector<HTMLDivElement>('#empty-state')
const loadingState = document.querySelector<HTMLDivElement>('#loading-state')
const weatherResult = document.querySelector<HTMLDivElement>('#weather-result')

if (!form || !input || !button || !emptyState || !loadingState || !weatherResult) {
  throw new Error('Estrutura principal da aplicação não encontrada.')
}

const searchForm = form
const cityInput = input
const searchButton = button
const emptyStateElement = emptyState
const loadingStateElement = loadingState
const weatherResultElement = weatherResult

function clearWeatherResult(): void {
  document.querySelectorAll<HTMLElement>(
    '#weather-sidebar p, #weather-sidebar h2, #weather-sidebar span, #weather-main dd',
  ).forEach((element) => {
    element.textContent = ''
  })
}

function setUiState(state: WeatherUiState): void {
  emptyStateElement.hidden = state !== 'empty'
  loadingStateElement.hidden = state !== 'loading'
  weatherResultElement.hidden = state !== 'result'

  const isLoading = state === 'loading'
  cityInput.disabled = isLoading
  searchButton.disabled = isLoading
}

function formatCityDate(timezone: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: timezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

function setText(selector: string, value: string): void {
  const element = document.querySelector<HTMLElement>(selector)
  if (element) {
    element.textContent = value
  }
}

function renderDayNightIcon(isDay: number): void {
  const iconContainer = document.querySelector<HTMLElement>('#weather-day-night-icon')
  if (!iconContainer) {
    return
  }

  const icon = document.createElement('img')
  icon.src = isDay === 1
    ? new URL('./assets/sun.svg', import.meta.url).href
    : new URL('./assets/moon.svg', import.meta.url).href
  icon.alt = ''
  icon.width = 24
  icon.height = 24
  iconContainer.replaceChildren(icon)
}

function renderWeather(data: CombinedWeatherData): void {
  const { current, current_units } = data

  setText(
    '#weather-temperature',
    `${current.temperature_2m}${current_units.temperature_2m}`,
  )
  setText('#weather-location', `${data.name}, ${data.country_code}`)
  setText('#weather-date', formatCityDate(data.timezone))
  setText('#weather-day-night-text', current.is_day === 1 ? 'Dia' : 'Noite')
  renderDayNightIcon(current.is_day)
  setText(
    '#weather-condition',
    getWeatherDescription(current.weather_code),
  )
  setText(
    '#weather-humidity',
    `${current.relative_humidity_2m}${current_units.relative_humidity_2m}`,
  )
  setText(
    '#weather-apparent-temperature',
    `${current.apparent_temperature}${current_units.apparent_temperature}`,
  )
  setText(
    '#weather-precipitation',
    `${current.precipitation_probability}${current_units.precipitation_probability}`,
  )
  setText(
    '#weather-wind',
    `${current.wind_speed_10m} ${current_units.wind_speed_10m} · ${current.wind_direction_10m}° (${getWindDirection(current.wind_direction_10m)})`,
  )
}

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault()

  const cityName = cityInput.value.trim()
  if (cityName === '') {
    return
  }

  clearWeatherResult()
  setUiState('loading')

  const result = await searchWeather(cityName)

  if (result) {
    renderWeather(result)
    setUiState('result')
  } else {
    setUiState('empty')
  }
})

setUiState('empty')
