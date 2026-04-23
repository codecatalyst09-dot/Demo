import React from "react";
import styles from "./EmptyState.module.css";

export default function EmptyState({ search, hasFilters, onReset }) {
  const hasSearch = search.trim().length > 0;

  return (
    <div className={styles.wrapper}>
      <div className={styles.illustration}>
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h3 className={styles.title}>No items found</h3>
      <p className={styles.sub}>
        {hasSearch
          ? <>No results for <strong>"{search}"</strong>. Try a different keyword.</>
          : "Your current filters don't match any items."}
      </p>
      {(hasSearch || hasFilters) && (
        <button className={styles.resetBtn} onClick={onReset} id="empty-state-reset">
          Clear all filters
        </button>
      )}
    </div>
  );
}
