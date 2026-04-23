import React from "react";
import styles from "./FilterBar.module.css";
import { CATEGORIES, STATUSES } from "../../data/mockData";

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

function SelectField({ id, label, value, onChange, options }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      <div className={styles.selectWrap}>
        <select id={id} className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="All">All {label}s</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <span className={styles.chevron}><ChevronDown /></span>
      </div>
    </div>
  );
}

const SORT_OPTIONS = [
  { value: "date", label: "Date" },
  { value: "name", label: "Name" },
  { value: "status", label: "Status" },
];

export default function FilterBar({ filters, onFilterChange }) {
  const { status, category, sortBy, sortDir } = filters;

  const toggleDir = () =>
    onFilterChange("sortDir", sortDir === "asc" ? "desc" : "asc");

  return (
    <div className={styles.bar}>
      <SelectField
        id="filter-status"
        label="Status"
        value={status}
        onChange={(v) => onFilterChange("status", v)}
        options={STATUSES}
      />
      <SelectField
        id="filter-category"
        label="Category"
        value={category}
        onChange={(v) => onFilterChange("category", v)}
        options={CATEGORIES}
      />

      <div className={styles.field}>
        <label htmlFor="sort-by" className={styles.label}>Sort by</label>
        <div className={styles.sortRow}>
          <div className={styles.selectWrap}>
            <select
              id="sort-by"
              className={styles.select}
              value={sortBy}
              onChange={(e) => onFilterChange("sortBy", e.target.value)}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <span className={styles.chevron}><ChevronDown /></span>
          </div>
          <button
            id="sort-dir-toggle"
            className={styles.dirBtn}
            onClick={toggleDir}
            aria-label={`Sort ${sortDir === "asc" ? "descending" : "ascending"}`}
            title={sortDir === "asc" ? "Ascending" : "Descending"}
          >
            <span className={sortDir === "asc" ? styles.asc : styles.desc}>
              {sortDir === "asc" ? "↑" : "↓"}
            </span>
            <span className={styles.dirLabel}>{sortDir === "asc" ? "Asc" : "Desc"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
