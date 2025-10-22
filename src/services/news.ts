import { http } from './http';
import type { NewsResponse } from '../types/news';
export async function fetchNews(limit = 10) {
  const url = `https://api.spaceflightnewsapi.net/v4/articles?limit=${limit}`;
  const { data } = await http.get<NewsResponse>(url);
  return data;
}
