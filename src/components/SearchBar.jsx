import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Поиск по делам..."
      value={value}
      onChange={onChange}
      className="search-bar"
    />
  );
}

export default SearchBar;