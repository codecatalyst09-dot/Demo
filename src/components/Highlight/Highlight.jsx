import React from "react";
import styles from "./Highlight.module.css";

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Wraps substrings matching `query` in a <mark> element.
 */
export default function Highlight({ text, query }) {
  if (!query || !query.trim()) return <>{text}</>;

  const regex = new RegExp(`(${escapeRegex(query.trim())})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className={styles.mark}>{part}</mark>
        ) : part ? (
          <span key={i}>{part}</span>
        ) : null
      )}
    </>
  );
}
