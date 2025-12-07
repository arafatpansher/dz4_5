import { useState } from "react";
import styles from "./Search.module.css";
import { debounce } from "../../debounce";

export default function Search({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  const debouncedSearch = debounce((value) => {
    onSearch(value);
  }, 600);

  const handleChange = (e) => {
    setInputValue(e.target.value);
    debouncedSearch(e.target.value.trim());
  };

  return (
    <div className={styles.search}>
      <input
        type="text"
        placeholder="Введите город..."
        value={inputValue}
        onChange={handleChange}
      />
    </div>
  );
}
