"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./itinerary-guide.module.css";

type Stop = { number: string; name: string };

export function ItineraryGuide({ stops, children }: {
  stops: readonly Stop[];
  children: ReactNode;
}) {
  const layout = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const container = layout.current;
    if (!container) return;
    const entries = stops.map((stop) => document.getElementById(`place-${stop.number}`));
    const header = document.querySelector(".site-header");
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      const anchorOffset = Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 24;
      // Read inside the visible card, beyond the server-rendered anchor clearance.
      const readingLine = anchorOffset + 64;
      container.style.setProperty("--reading-offset", `${anchorOffset}px`);
      const bounds = container.getBoundingClientRect();
      const currentRect = entries[current]?.getBoundingClientRect();
      let next = current;
      let distance = currentRect
        ? Math.max(currentRect.top - readingLine, readingLine - currentRect.bottom, 0)
        : Infinity;
      entries.forEach((entry, index) => {
        if (!entry) return;
        const rect = entry.getBoundingClientRect();
        const gap = Math.max(rect.top - readingLine, readingLine - rect.bottom, 0);
        // A small dead band prevents flicker between adjacent entries.
        if (gap < distance - 8) {
          distance = gap;
          next = index;
        }
      });
      if (bounds.top > window.innerHeight || bounds.bottom < readingLine) next = -1;
      if (next !== current) {
        current = next;
        setActive(next < 0 ? null : stops[next].number);
      }
      const link = list.current?.children[next] as HTMLElement | undefined;
      if (link) list.current?.style.setProperty("--marker-y", `${link.offsetTop + link.offsetHeight / 2 - 4}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(container);
    if (header) resize.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [stops]);

  return (
    <div className={styles.layout} ref={layout}>
      <nav className={styles.navigation} aria-label="Sacred places reading guide">
        <p>Explore the seven places</p>
        <ol ref={list} className={styles.list} data-active={active !== null}>
          {stops.map((stop) => (
            <li key={stop.number}>
              <a href={`#place-${stop.number}`} aria-current={active === stop.number ? "location" : undefined}>
                <span>{stop.number}</span>{stop.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className={styles.entries}>{children}</div>
    </div>
  );
}
