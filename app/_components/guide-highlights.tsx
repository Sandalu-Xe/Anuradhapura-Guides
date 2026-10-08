"use client";

import { useState } from "react";
import styles from "./guide-highlights.module.css";
import { ResponsiveDescription } from "./responsive-description";

type Highlight = { title: string; copy: string };

export function GuideHighlights({ items }: { items: readonly Highlight[] }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="shell guide-highlights-grid">
      {items.map((item, index) => (
        <article
          className={`guide-highlight-card ${styles.card}`}
          data-selected={selected === item.title}
          key={item.title}
        >
          <button
            type="button"
            className={styles.select}
            aria-label={`Highlight ${item.title}`}
            aria-pressed={selected === item.title}
            onClick={() => setSelected((current) => current === item.title ? null : item.title)}
          />
          <span className="highlight-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <ResponsiveDescription text={item.copy} />
        </article>
      ))}
    </div>
  );
}
