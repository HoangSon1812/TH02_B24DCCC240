import { FormEvent, useState } from 'react';
import { fetchWeather } from '../services/weather';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function WeatherApp() {
  const [city, setCity] = useState('Hanoi');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [tempC, setTempC] = useState<string | null>(null);
  const [desc, setDesc] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setErr(null);
    setTempC(null);
    setDesc(null);
    try {
      const data = await fetchWeather(city.trim());
      const cc = data.current_condition?.[0];
      setTempC(cc?.temp_C ?? null);
      setDesc(cc?.weatherDesc?.[0]?.value ?? null);
    } catch {
      setErr('Không lấy được dữ liệu thời tiết.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Bài 1: Ứng dụng thời tiết</h2>
      <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Nhập tên thành phố (Hanoi, Ho Chi Minh, London, ...)"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Xem</button>
      </form>

      {loading && <Loader />}
      {err && <ErrorMessage message={err} />}

      {!loading && !err && tempC && (
        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
          <p><b>Thành phố:</b> {city}</p>
          <p><b>Nhiệt độ:</b> {tempC} °C</p>
          <p><b>Tình trạng:</b> {desc}</p>
        </div>
      )}
    </div>
  );
}
