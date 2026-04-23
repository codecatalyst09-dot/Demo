import React, { useState, useEffect } from "react";
import styles from "./ScrollTopButton.module.css";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      id="scroll-top-btn"
      className={`${styles.btn} ${visible ? styles.visible : ""}`}
      onClick={scrollTop}
      aria-label="Back to top"
      title="Back to top"
    >
      ↑
    </button>
  );
}
