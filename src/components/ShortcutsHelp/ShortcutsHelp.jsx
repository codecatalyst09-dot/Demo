import React from "react";
import styles from "./ShortcutsHelp.module.css";

const shortcuts = [
  { keys: ["/"],        desc: "Focus search bar" },
  { keys: ["Esc"],      desc: "Clear search / close this panel" },
  { keys: ["G"],        desc: "Toggle Grid / List view" },
  { keys: ["D"],        desc: "Toggle Compact / Cozy density" },
  { keys: ["F"],        desc: "Toggle Favourites only" },
  { keys: ["←", "→"],  desc: "Previous / Next page" },
  { keys: ["?"],        desc: "Show this help panel" },
];

export default function ShortcutsHelp({ onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Keyboard Shortcuts</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">×</button>
        </div>
        <ul className={styles.list}>
          {shortcuts.map(({ keys, desc }) => (
            <li key={desc} className={styles.item}>
              <div className={styles.keys}>
                {keys.map((k) => <kbd key={k} className={styles.kbd}>{k}</kbd>)}
              </div>
              <span className={styles.desc}>{desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
