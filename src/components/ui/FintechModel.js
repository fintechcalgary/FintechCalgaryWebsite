"use client";

import { useState } from "react";
import TiltScene from "./TiltScene";
import styles from "./FintechModel.module.css";

const labels = {
  vault: "Turn the vault dial",
  book: "Raise the market chart",
  bulb: "Light up the bulb",
  blocks: "Separate the blockchain layers",
  bank: "Spin the bank coin",
  network: "Rotate the payment network",
  wallet: "Slide out the membership card",
  mail: "Lift the letter out of the envelope",
};

export default function FintechModel({ model, compact = false }) {
  const [active, setActive] = useState(false);

  return (
    <TiltScene
      className={`${styles.scene} ${compact ? styles.compact : ""}`}
      data-model={model}
      aria-label={labels[model]}
      aria-pressed={active}
      onClick={() => setActive((value) => !value)}
    >
      <span aria-hidden="true" className={styles.object}>
        <svg viewBox="0 0 320 240" className={styles.body}>
          <use href={`/fintech/models.svg#${model}`} />
        </svg>
        <svg viewBox="0 0 320 240" className={styles.detail}>
          <use href={`/fintech/models.svg#${model}-detail`} />
        </svg>
      </span>
    </TiltScene>
  );
}
