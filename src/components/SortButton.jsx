import React from "react";

function SortButton({ active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`sort-button ${active ? "active" : ""}`}
    >
      {active ? "Отключить сортировку" : "Сортировать по алфавиту"}
    </button>
  );
}

export default SortButton;
