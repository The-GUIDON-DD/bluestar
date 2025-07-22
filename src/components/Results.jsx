import { useState } from "react";
import styles from "./Results.module.css";

function ReversibleCard({ front, back, selectedClass, selectCard }) {
  const [isFront, setIsFront] = useState(true);

  return (
    <div className={`${styles.cardWrapper} ${selectedClass}`}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={(e) => { selectCard(); setIsFront(selectedClass != styles.selected); }}
      >
        <div className={`${styles.cardFront} ${styles.cardSide}`}>
          <p>{front}</p>
        </div>
        <div className={`${styles.cardBack} ${styles.cardSide}`}>
          <p>{back}</p>
        </div>
      </article>
    </div>
  );
}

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
          <ReversibleCard key={i}
            front={`This is front ${i}`}
            back={`This is back ${i}`}
            selectedClass={selectedClass(i)}
            selectCard={(e) => setSelectedCard(i)}
          />
        ))}
      </div>
      <button
        onClick={selectedCard != -1 ? ((e) => setSelectedCard(-1)) : undefined}
        className={selectedCard == -1 && styles.hidden}
      >Back to results</button>
    </section>
  );
}
