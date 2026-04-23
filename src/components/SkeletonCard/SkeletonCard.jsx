import React from "react";
import styles from "./SkeletonCard.module.css";

export default function SkeletonCard({ index = 0 }) {
  return (
    <div className={styles.card} style={{ animationDelay: `${index * 50}ms` }}>
      <div className={styles.top}>
        <div className={`${styles.shimmer} ${styles.chip}`} />
        <div className={`${styles.shimmer} ${styles.badge}`} />
      </div>
      <div className={`${styles.shimmer} ${styles.title}`} />
      <div className={`${styles.shimmer} ${styles.desc}`} />
      <div className={`${styles.shimmer} ${styles.descShort}`} />
      <div className={styles.footer}>
        <div className={`${styles.shimmer} ${styles.date}`} />
        <div className={`${styles.shimmer} ${styles.id}`} />
      </div>
    </div>
  );
}
