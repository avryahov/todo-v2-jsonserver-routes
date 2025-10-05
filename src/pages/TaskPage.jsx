import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { deleteTodo, fetchTodos, updateTodo } from "../services/api.js";

function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [todo, setTodo] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const todos = await fetchTodos();
        const found = todos.find((t) => t.id === Number(id));
        if (found) {
          setTodo(found);
          setEditTitle(found.title);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, [id]);

  const handleSave = async () => {
    if (!editTitle.trim()) return;
    try {
      const updated = await updateTodo(Number(id), editTitle);
      setTodo(updated);
      setIsEditing(false);
    } catch (err) {
      alert("Не удалось сохранить изменения");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Удалить задачу?")) {
      try {
        await deleteTodo(Number(id));
        navigate("/");
      } catch (err) {
        alert("Не удалось удалить задачу");
      }
    }
  };

  const handleGoBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (loading) {
    return <div className="App">Загрузка...</div>;
  }

  if (error || !todo) {
    navigate("/404", { replace: true });
    return null;
  }

  return (
    <div className="App">
      <button
        onClick={handleGoBack}
        className="btn-back"
        style={{ alignSelf: "flex-start", marginLeft: "-320px" }}
      >
        ← Назад
      </button>
      <h1>Задача</h1>

      {isEditing ? (
        <div className="todo-item editing">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <div className="actions">
            <button onClick={handleSave} className="btn-save">
              Сохранить
            </button>
            <button onClick={() => setIsEditing(false)} className="btn-cancel">
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <div className="todo-item">
          <p
            style={{
              textAlign: "left",
              wordBreak: "break-word",
              width: "100%",
            }}
          >
            {todo.title}
          </p>
          <div className="actions">
            <button onClick={() => setIsEditing(true)} className="btn-edit">
              ✏️
            </button>
            <button onClick={handleDelete} className="btn-delete">
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskPage;
