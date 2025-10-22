import { Link, Routes, Route } from "react-router-dom";
import WeatherApp from "./pages/WeatherApp";
import StudentsApp from "./pages/StudentsApp";
import StudentDetail from "./pages/StudentDetail";
import NewsApp from "./pages/NewsApp";

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Router OK</h1>
      <nav style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <Link to="/weather">Bài 1: Thời tiết</Link>
        <Link to="/students">Bài 2: Sinh viên</Link>
        <Link to="/news">Bài 3: Tin tức</Link>
      </nav>
      <Routes>
        <Route path="/weather" element={<WeatherApp />} />
        <Route path="/students" element={<StudentsApp />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<NewsApp />} />
        <Route
          path="*"
          element={
            <div>
              <h2>Chào mừng đến với ứng dụng thực hành React!</h2>
              <p>Hãy chọn một bài ở thanh điều hướng bên trên để bắt đầu.</p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
