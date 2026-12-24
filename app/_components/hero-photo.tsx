"use client";

import { SiteImage as Image } from "@/app/_components/site-image";
import { useEffect, useRef, useState } from "react";
import styles from "./hero-photo.module.css";

export function HeroPhoto() {
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function closePhoto() {
    const element = dialog.current;
    if (!element?.open || closeTimer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.close();
      return;
    }
    element.dataset.closing = "true";
    closeTimer.current = setTimeout(() => {
      element.close();
      delete element.dataset.closing;
      closeTimer.current = null;
    }, 200);
  }

  function openPhoto() {
    previousOverflow.current = document.body.style.overflow;
    dialog.current?.showModal();
    setIsOpen(true);
    closeButton.current?.focus();
    document.body.style.overflow = "hidden";
  }

  useEffect(() => {
    const element = dialog.current;
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (element?.open)
        document.body.style.overflow = previousOverflow.current;
    };
  }, []);

  return (
    <>
      <div className={styles.preview}>
        <Image
          src="/places/ruwanweliseya.jpg"
          alt="Ruwanweli Maha Seya in Anuradhapura"
          width={1600}
          height={800}
          sizes="(max-width: 620px) 100vw, (max-width: 970px) 520px, 600px"
          loading="eager"
          fetchPriority="high"
        />
        <button
          type="button"
          ref={trigger}
          className={styles.trigger}
          onClick={openPhoto}
          aria-label="Enlarge photo of Ruwanweli Maha Seya"
          aria-haspopup="dialog"
        >
          <span className={styles.hint}>View full image</span>
          <span className={styles.caption}>
            Ruwanweli Maha Seya <small>Anuradhapura · Sri Lanka</small>
          </span>
        </button>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Ruwanweli Maha Seya photo"
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
        onClose={() => {
          setIsOpen(false);
          document.body.style.overflow = previousOverflow.current;
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <button
          className={styles.backdropClose}
          tabIndex={-1}
          aria-label="Close photo backdrop"
          onClick={closePhoto}
        />
        <div className={styles.content}>
          <button
            ref={closeButton}
            className={styles.close}
            onClick={closePhoto}
            aria-label="Close photo"
          >
            ×
          </button>
          {isOpen && (
            <Image
              src="/places/ruwanweliseya.jpg"
              alt="Full view of Ruwanweli Maha Seya, Anuradhapura, Sri Lanka"
              width={1600}
              height={800}
              sizes="95vw"
              loading="eager"
            />
          )}
          <p>Ruwanweli Maha Seya · Anuradhapura, Sri Lanka</p>
        </div>
      </dialog>
    </>
  );
}
