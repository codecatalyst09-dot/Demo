import React from "react";
import styles from "./ItemCard.module.css";
import Highlight from "../Highlight/Highlight";

const STATUS_META = {
  Active:    { color: "var(--status-active)",    bg: "var(--status-active-bg)",    pulse: true },
  Pending:   { color: "var(--status-pending)",   bg: "var(--status-pending-bg)",   pulse: true },
  Completed: { color: "var(--status-completed)", bg: "var(--status-completed-bg)", pulse: false },
  Archived:  { color: "var(--status-archived)",  bg: "var(--status-archived-bg)",  pulse: false },
};

const CATEGORY_ICONS = {
  Design: "🎨", Development: "⚙️", Marketing: "📣", Research: "🔬", Operations: "🏗️",
};

const CalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function ItemCard({ item, index, searchQuery = "", isFavourite = false, onToggleFavourite, viewMode = "grid", density = "comfortable" }) {
  const meta = STATUS_META[item.status] || {};

  const cardClass = [
    styles.card,
    viewMode === "list" ? styles.listCard : "",
    density === "compact" ? styles.compact : "",
  ].filter(Boolean).join(" ");

  return (
    <article className={cardClass} style={{ animationDelay: `${Math.min(index * 35, 350)}ms` }}>

      {/* Category + Status */}
      <div className={styles.top}>
        <span className={styles.categoryChip}>
          <span className={styles.catIcon}>{CATEGORY_ICONS[item.category]}</span>
          {item.category}
        </span>
        <div className={styles.topRight}>
          <span className={styles.statusBadge} style={{ color: meta.color, background: meta.bg }}>
            {meta.pulse && <span className={styles.dot} style={{ background: meta.color }} />}
            {item.status}
          </span>
          <button
            className={`${styles.favBtn} ${isFavourite ? styles.favActive : ""}`}
            onClick={() => onToggleFavourite(item.id)}
            aria-label={isFavourite ? "Remove favourite" : "Add favourite"}
            title={isFavourite ? "Unfavourite" : "Favourite"}
          >
            <HeartIcon filled={isFavourite} />
          </button>
        </div>
      </div>

      {/* Name */}
      <h2 className={styles.name}>
        <Highlight text={item.name} query={searchQuery} />
      </h2>

      {/* Description — hidden in compact list mode */}
      {!(viewMode === "list" && density === "compact") && (
        <p className={styles.description} title={item.description}>
          <Highlight text={item.description} query={searchQuery} />
        </p>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.date}><CalIcon /> {formatDate(item.date)}</span>
        <span className={styles.id}>#{String(item.id).padStart(3, "0")}</span>
      </div>
    </article>
  );
}
