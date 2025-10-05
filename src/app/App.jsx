import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AddTodoForm from "../components/AddTodoForm.jsx";
import SearchBar from "../components/SearchBar.jsx";
import SortButton from "../components/SortButton.jsx";
import TodoList from "../components/TodoList.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import TaskPage from "../pages/TaskPage.jsx";
import {
  addTodo,
  deleteTodo,
  fetchTodos,
  updateTodo,
} from "../services/api.js";
import { debounce } from "../utils/debounce.js";

function App() {
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByAlphabet, setSortByAlphabet] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const data = await fetchTodos();
    setTodos(data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const newTodo = await addTodo(title);
      if (
        !newTodo ||
        typeof newTodo !== "object" ||
        !newTodo.id ||
        !newTodo.title
      ) {
        console.error("Invalid new todo:", newTodo);
        return;
      }
      setTodos((prev) => [...prev, newTodo]);
      setTitle("");
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  const handleUpdate = async (id, newTitle) => {
    if (!newTitle.trim()) return;
    try {
      const updated = await updateTodo(id, newTitle);
      if (!updated || typeof updated !== "object" || !updated.id) {
        console.error("Invalid response from server:", updated);
        return;
      }
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, title: updated.title } : todo
        )
      );
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  const debouncedSearch = debounce((term) => {
    setSearchTerm(term);
  }, 300);

  const filteredTodos = todos.filter((todo) => {
    if (!todo || typeof todo !== "object" || !todo.title) return false;
    return todo.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const sortedTodos = sortByAlphabet
    ? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
    : filteredTodos;

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="App">
            <h1>Todo List</h1>
            <AddTodoForm title={title} setTitle={setTitle} onAdd={handleAdd} />
            <SearchBar
              value={searchTerm}
              onChange={(e) => debouncedSearch(e.target.value)}
            />
            <SortButton
              active={sortByAlphabet}
              onClick={() => setSortByAlphabet(!sortByAlphabet)}
            />
            <TodoList
              todos={sortedTodos}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          </div>
        }
      />
      <Route path="/task/:id" element={<TaskPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default App;
