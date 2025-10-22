export type Article = {
  id: number;
  title: string;
  url: string;
  image_url: string | null;
  summary: string;
  published_at: string;
};
export type NewsResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
};
