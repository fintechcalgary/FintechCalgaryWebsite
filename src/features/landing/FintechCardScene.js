"use client";

import { useState } from "react";
import TiltScene from "@/components/ui/TiltScene";
import styles from "./FintechCardScene.module.css";

export default function FintechCardScene() {
  const [flipped, setFlipped] = useState(false);

  return (
    <TiltScene
      className={styles.scene}
      aria-label={`Show ${flipped ? "front" : "back"} of FinTech Calgary card`}
      onClick={() => setFlipped((value) => !value)}
    >
      <span aria-hidden="true" className={styles.orbit} />
      <span aria-hidden="true" className={styles.tilt}>
        <span className={`${styles.card} ${flipped ? styles.flipped : ""}`}>
          <span className={styles.face}>
            <span className={`${styles.brand} font-display`}>FinTech Calgary</span>
            <span className={`${styles.number} font-mono`}>•••• •••• •••• 2026</span>
            <span className={`${styles.member} font-mono`}>Community member</span>
          </span>
          <span className={`${styles.face} ${styles.back}`}>
            <span className={styles.logo} />
          </span>
        </span>
      </span>
      <span aria-hidden="true" className={`${styles.token} ${styles.chart}`} />
      <span aria-hidden="true" className={`${styles.token} ${styles.ether}`} />
      <span aria-hidden="true" className={`${styles.token} ${styles.dollar}`} />
      <span aria-hidden="true" className={`${styles.token} ${styles.stack}`} />
    </TiltScene>
  );
}
