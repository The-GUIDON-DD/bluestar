import { useState } from "react";
import styles from "./Results.module.css";
import { usePageData } from "../PageContext";
import data from "../data/data.json";
import { motion } from "motion/react";

function ReversibleCard({ front, back, selectedClass, selectCard }) {
  const [isFront, setIsFront] = useState(true);

  return (
    <div className={`${styles.cardWrapper} ${selectedClass}`}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={selectedClass != styles.default ? undefined : (e) => { selectCard(); setIsFront(selectedClass != styles.selected); }}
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
    <section className={styles.results}>
      <div className={styles.headers}>
        <div className={styles.centerHeader}>
          <h1
            className={styles.results}
            style={{ opacity: `${selectedCard == -1 ? 1 : 0}` }}
          >Results</h1>
        </div>
        {[0, 1, 2].map((i) => (
          <div className={styles.centerHeader}>
            <h1
              className={styles.results}
              style={{ opacity: `${selectedCard == i ? 1 : 0}` }}
            >{headers[i]}</h1>
          </div>
        ))}
      </div>
      <p
        style={{
          opacity: `${selectedCard == -1 ? 1 : 0}`,
          transition: "opacity ease-in-out 500ms",
        }}
      >
        Click each card to view
      </p>
      <motion.div
        className={styles.container}
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75 }}
      >
        {[0, 1, 2].map((i) => (
          <ReversibleCard key={i}
            front={headers[i]}
            back={calculateResult()[headers[i].toLowerCase()]}
            selectedClass={selectedClass(i)}
            selectCard={(e) => setSelectedCard(i)}
          />
        ))}
      </motion.div>
      <button
        onClick={selectedCard != -1 ? ((e) => setSelectedCard(-1)) : undefined}
        className={selectedCard == -1 && styles.hidden}
      >Back to results</button>
    </section>
  );
}
