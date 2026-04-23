import React from "react";
import styles from "./ViewToggle.module.css";

const GridIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
);

const ListIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/>
    <circle cx="3" cy="6" r="1" fill="currentColor"/><circle cx="3" cy="12" r="1" fill="currentColor"/><circle cx="3" cy="18" r="1" fill="currentColor"/>
  </svg>
);

const DensityIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="5" x2="21" y2="5"/><line x1="3" y1="10" x2="21" y2="10"/>
    <line x1="3" y1="15" x2="21" y2="15"/><line x1="3" y1="20" x2="21" y2="20"/>
  </svg>
);

const ShortcutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

export default function ViewToggle({ viewMode, onViewChange, density, onDensityChange, onShowShortcuts }) {
  return (
    <div className={styles.group}>
      <div className={styles.toggle} role="group" aria-label="View mode">
        <button id="view-grid" className={`${styles.btn} ${viewMode === "grid" ? styles.active : ""}`}
          onClick={() => onViewChange("grid")} aria-pressed={viewMode === "grid"} title="Grid view (G)">
          <GridIcon />
        </button>
        <button id="view-list" className={`${styles.btn} ${viewMode === "list" ? styles.active : ""}`}
          onClick={() => onViewChange("list")} aria-pressed={viewMode === "list"} title="List view (G)">
          <ListIcon />
        </button>
      </div>

      <button id="density-toggle"
        className={`${styles.btn} ${styles.outline} ${density === "compact" ? styles.active : ""}`}
        onClick={() => onDensityChange(density === "compact" ? "comfortable" : "compact")}
        title="Toggle density (D)">
        <DensityIcon />
        <span>{density === "compact" ? "Compact" : "Cozy"}</span>
      </button>

      <button id="shortcuts-btn" className={`${styles.btn} ${styles.outline}`}
        onClick={onShowShortcuts} title="Keyboard shortcuts (?)">
        <ShortcutIcon />
      </button>
    </div>
  );
}
