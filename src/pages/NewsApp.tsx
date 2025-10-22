import { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
  summary: string;
  published_at: string;
}

export default function NewsApp() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios.get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then(res => setArticles(res.data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Bài 3: Ứng dụng xem tin tức</h2>
      {articles.map(a => (
        <div key={a.id} style={{ border: "1px solid #ccc", borderRadius: 8, marginBottom: 16, padding: 8 }}>
          <img src={a.image_url} alt={a.title} width="100%" style={{ borderRadius: 8 }} />
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <p><i>Ngày đăng: {new Date(a.published_at).toLocaleString()}</i></p>
          <a href={a.url} target="_blank">Đọc thêm</a>
        </div>
      ))}
    </div>
  );
}
