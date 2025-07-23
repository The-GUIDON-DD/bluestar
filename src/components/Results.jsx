import { useState } from "react";
import styles from "./Results.module.css";
import { usePageData } from "../PageContext";
import data from "../data/data.json";

function ReversibleCard({ front, back, selectedClass, selectCard }) {
  const [isFront, setIsFront] = useState(true);

  return (
    <div className={`${styles.cardWrapper} ${selectedClass}`}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={(e) => { selectCard(); setIsFront(selectedClass != styles.selected); }}
      >
        <div className={`${styles.cardFront} ${styles.cardSide}`}>
          <h2>{front}</h2>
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
  const headers = ["Prediction", "Signs", "Advice"];
  const pageData = usePageData();

  function max(arr) {
    let maxElem = arr[0];

    for (const elem of arr) {
      if (elem > maxElem) { maxElem = elem; }
    }

    return maxElem;
  }

  function maxCategory(categories) {
    let maxElem = categories[0];

    for (const cat of categories) {
      if (max(pageData.scores[cat]) > max(pageData.scores[maxElem])) {
        maxElem = cat;
      }
    }

    return maxElem;
  }

  function calculateResult() {
    const categories = ["friends", "love", "acads", "career", "family"];
    const highestCategory = maxCategory(categories);
    const highestIndex = pageData.scores[highestCategory][1] > pageData.scores[highestCategory][0] ? 1 : 0;
    return data.outcomes[highestCategory][highestIndex];
  }

  function selectedClass(i) {
    if (selectedCard == -1) {
      return styles.default;
    }

    return selectedCard == i ? styles.selected : styles.unselected
  }

  return (
    <section>
      <h1 className={styles.results}>{selectedCard == -1 ? "Results" : headers[selectedCard]}</h1>
      <p
        style={{ opacity: `${selectedCard == -1 ? 1 : 0}` }}
      >
        Click each card to view
      </p>
      <div className={styles.container}>
        {[0, 1, 2].map((i) => (
          <ReversibleCard key={i}
            front={headers[i]}
            back={calculateResult()[headers[i].toLowerCase()]}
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
