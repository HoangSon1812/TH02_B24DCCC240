import { http } from './http';
import type { WeatherResponse } from '../types/weather';
export async function fetchWeather(city: string) {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
  const { data } = await http.get<WeatherResponse>(url);
  return data;
}

