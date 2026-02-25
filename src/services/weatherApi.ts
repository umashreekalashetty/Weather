import axios, { type AxiosInstance, type AxiosError } from 'axios';
import type {
  CurrentWeatherResponse,
  ForecastResponse,
  HistoricalResponse,
  MarineResponse,
  LocationsResponse,
  ApiError,
  WeatherUnit,
} from '../types/weather';

const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;
const BASE_URL = 'https://api.weatherstack.com';

class WeatherApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add API key to all requests
        if (config.params) {
          config.params.access_key = API_KEY;
        } else {
          config.params = { access_key: API_KEY };
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response?.data?.error) {
          const apiError = error.response.data.error;
          throw new Error(`Weatherstack API Error ${apiError.code}: ${apiError.info}`);
        }
        throw new Error('Network error occurred while fetching weather data');
      }
    );
  }

  // Current Weather
  async getCurrentWeather(
    query: string,
    unit: WeatherUnit = 'm'
  ): Promise<CurrentWeatherResponse> {
    const response = await this.client.get<CurrentWeatherResponse>('/current', {
      params: {
        query,
        units: unit,
      },
    });
    return response.data;
  }

  // Forecast
  async getForecast(
    query: string,
    days: number = 7,
    unit: WeatherUnit = 'm'
  ): Promise<ForecastResponse> {
    const response = await this.client.get<ForecastResponse>('/forecast', {
      params: {
        query,
        forecast_days: Math.min(days, 14),
        units: unit,
      },
    });
    return response.data;
  }

  // Historical Weather
  async getHistorical(
    query: string,
    date: string,
    unit: WeatherUnit = 'm',
    hourly: number = 0
  ): Promise<HistoricalResponse> {
    const response = await this.client.get<HistoricalResponse>('/historical', {
      params: {
        query,
        historical_date: date,
        units: unit,
        hourly: hourly > 0 ? 1 : 0,
        interval: hourly,
      },
    });
    return response.data;
  }

  // Historical Date Range
  async getHistoricalRange(
    query: string,
    startDate: string,
    endDate: string,
    unit: WeatherUnit = 'm'
  ): Promise<HistoricalResponse> {
    const response = await this.client.get<HistoricalResponse>('/historical', {
      params: {
        query,
        historical_date_start: startDate,
        historical_date_end: endDate,
        units: unit,
      },
    });
    return response.data;
  }

  // Marine Weather
  async getMarineWeather(
    query: string,
    unit: WeatherUnit = 'm'
  ): Promise<MarineResponse> {
    const response = await this.client.get<MarineResponse>('/marine', {
      params: {
        query,
        units: unit,
      },
    });
    return response.data;
  }

  // Location Search / Autocomplete
  async searchLocations(query: string): Promise<LocationsResponse> {
    const response = await this.client.get<LocationsResponse>('/locations', {
      params: {
        query,
      },
    });
    return response.data;
  }

  // Bulk Current Weather (multiple locations)
  async getBulkCurrentWeather(
    queries: string[],
    unit: WeatherUnit = 'm'
  ): Promise<CurrentWeatherResponse[]> {
    const queryString = queries.join(';');
    const response = await this.client.get<CurrentWeatherResponse>('/current', {
      params: {
        query: queryString,
        units: unit,
      },
    });
    // Weatherstack returns array for bulk requests
    return Array.isArray(response.data) ? response.data : [response.data];
  }
}

export const weatherApi = new WeatherApiService();
export default weatherApi;
