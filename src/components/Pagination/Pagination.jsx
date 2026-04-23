import React from "react";
import styles from "./Pagination.module.css";
import { ITEMS_PER_PAGE } from "../../data/constants";

export default function Pagination({ page, totalPages, totalItems, onPageChange }) {
  if (totalPages <= 1) return null;

  // Build page number array with ellipsis
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "…") {
      pages.push("…");
    }
  }

  const from = (page - 1) * ITEMS_PER_PAGE + 1;
  const to   = Math.min(page * ITEMS_PER_PAGE, totalItems);

  return (
    <nav className={styles.nav} aria-label="Pagination">
      <span className={styles.info}>{from}–{to} of {totalItems}</span>

      <div className={styles.controls}>
        <button className={styles.arrow} onClick={() => onPageChange(page - 1)}
          disabled={page === 1} aria-label="Previous page" title="Previous (←)">
          ←
        </button>

        {pages.map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className={styles.ellipsis}>…</span>
          ) : (
            <button key={p}
              className={`${styles.pageBtn} ${p === page ? styles.active : ""}`}
              onClick={() => onPageChange(p)} aria-current={p === page ? "page" : undefined}>
              {p}
            </button>
          )
        )}

        <button className={styles.arrow} onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages} aria-label="Next page" title="Next (→)">
          →
        </button>
      </div>
    </nav>
  );
}
