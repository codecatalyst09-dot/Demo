import React from "react";
import styles from "./ActiveFilters.module.css";

function buildPills(filters) {
  const pills = [];
  if (filters.status   !== "All")  pills.push({ key: "status",   label: `Status: ${filters.status}` });
  if (filters.category !== "All")  pills.push({ key: "category", label: `Category: ${filters.category}` });
  if (filters.sortBy   !== "date") pills.push({ key: "sortBy",   label: `Sort: ${filters.sortBy.charAt(0).toUpperCase() + filters.sortBy.slice(1)}` });
  if (filters.sortDir  === "asc")  pills.push({ key: "sortDir",  label: "↑ Ascending" });
  if (filters.showFavouritesOnly)  pills.push({ key: "showFavouritesOnly", label: "♥ Favourites" });
  return pills;
}

export default function ActiveFilters({ filters, onRemove, onReset }) {
  const pills = buildPills(filters);
  if (pills.length === 0) return null;

  return (
    <div className={styles.row}>
      <span className={styles.label}>Active:</span>
      {pills.map(({ key, label }) => (
        <span key={key} className={styles.pill}>
          {label}
          <button className={styles.remove} onClick={() => onRemove(key)} aria-label={`Remove ${label}`}>×</button>
        </span>
      ))}
      <button className={styles.clearAll} onClick={onReset} id="clear-all-filters">Clear all</button>
    </div>
  );
}
