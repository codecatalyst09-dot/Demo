import React, { forwardRef } from "react";
import styles from "./SearchBar.module.css";

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const SearchBar = forwardRef(function SearchBar({ value, onChange }, ref) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}><SearchIcon /></span>
      <input
        ref={ref}
        id="search-input"
        type="text"
        className={styles.input}
        placeholder="Search by name or description… ( / )"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        spellCheck="false"
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange("")} aria-label="Clear search">
          <ClearIcon />
        </button>
      )}
    </div>
  );
});

export default SearchBar;
