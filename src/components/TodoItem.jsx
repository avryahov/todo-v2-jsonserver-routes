import { useNavigate } from "react-router-dom";

function TodoItem({ todo }) {
  const navigate = useNavigate();

  if (!todo) return null;

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + "...";
  };

  const handleClick = () => {
    navigate(`/task/${todo.id}`);
  };

  return (
    <li
      className="todo-item"
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <span>{truncateText(todo.title)}</span>
    </li>
  );
}

export default TodoItem;
