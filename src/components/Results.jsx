import { useState } from "react";
import styles from "./Results.module.css";

export default function Results() {
  const [selectedCard, setSelectedCard] = useState(-1);

  function selectedClass(i) {
    if (selectedCard == -1) {
      return styles.default;
    }

    return selectedCard == i ? styles.selected : styles.unselected
  }

  return (
    <section>
      <div className={styles.container}>
        {[0, 1, 2].map((i) => (
          <div
            className={`${selectedClass(i)} ${styles.card}`}
            onClick={(e) => setSelectedCard(i)}
          >
            <p>This is result {i}.</p>
          </div>
        ))}
      </div>
      <button
        onClick={selectedCard != -1 && ((e) => setSelectedCard(-1))}
        className={selectedCard == -1 && styles.hidden}
      >Back to results</button>
    </section>
  );
}
