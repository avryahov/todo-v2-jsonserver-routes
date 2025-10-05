function AddTodoForm({ title, setTitle, onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(e);
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Новое дело..."
        className="input"
      />
      <button type="submit" className="btn-add">
        Добавить
      </button>
    </form>
  );
}

export default AddTodoForm;
