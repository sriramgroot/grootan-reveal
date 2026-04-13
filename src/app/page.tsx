"use client";
import { useEffect, useState } from "react";
import styles from "./reveal.module.css";

type Stage = "waiting" | "revealing" | "done";

export default function RevealPage() {
  const [stage, setStage]   = useState<Stage>("waiting");
  const [count, setCount]   = useState(5);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/status", {
          cache: "no-store",
          next: { revalidate: 0 },
        });
        const data = await res.json();
        if (data.revealed) {
          clearInterval(interval);
          startReveal();
        }
      } catch (_) {
        // silently retry — network blip should not crash the screen
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  function startReveal() {
    setStage("revealing");
    let n = 10;
    const timer = setInterval(() => {
      n--;
      setCount(n);
      if (n <= 0) {
        clearInterval(timer);
        setStage("done");
        setTimeout(() => {
          window.location.href = "https://grootan.com";
        }, 1500);
      }
    }, 1500);
  }

  return (
    <main className={styles.root}>
      {stage === "waiting" && (
        <div className={styles.screen}>
          <div className={styles.lockIcon}>&#128274;</div>
          <h1 className={styles.waitHeading}>Something big is coming.</h1>
          <p className={styles.waitSub}>Stand by.</p>
          <div className={styles.pulseRing} />
        </div>
      )}

      {stage === "revealing" && (
        <div className={styles.screen}>
          <div className={`${styles.curtain} ${styles.curtainLeft}`} />
          <div className={`${styles.curtain} ${styles.curtainCenter}`} />
          <div className={`${styles.curtain} ${styles.curtainRight}`} />
          <div className={styles.revealContent}>
            <h1 className={styles.brandName}>Grootan</h1>
            <p className={styles.tagline}>Welcome to the future.</p>
            <div className={styles.countdown}>{count > 0 ? count : ""}</div>
          </div>
        </div>
      )}

      {stage === "done" && (
        <div className={styles.screen}>
          <h1 className={styles.waitHeading}>Taking you there&hellip;</h1>
        </div>
      )}
    </main>
  );
}