import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <h1>404 — Страница не найдена</h1>
      <p>Запрашиваемая страница не существует.</p>
      <button
        onClick={() => navigate("/")}
        className="btn-add"
        style={{ marginTop: "20px" }}
      >
        Вернуться на главную
      </button>
    </div>
  );
}

export default NotFoundPage;
