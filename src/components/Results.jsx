import { useState } from "react";
import styles from "./Results.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import { motion } from "motion/react";
import { getOutcomes } from "../utils";
import ReversibleCard from "./ReversibleCard";

const headers = ["Prediction", "Signs", "Advice"];


export default function Results() {
  const [totalSelected, setTotalSelected] = useState(0);
  const pageData = usePageData();
  const dispatch = usePageDispatch();
  const outcomes = getOutcomes(pageData.answers);

  function selectCard() {
    setTotalSelected(totalSelected + 1);
  }

  return (
    <section className={styles.results}>
      <h1
        className={styles.results}
      >Results</h1>
      <p
        style={{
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
            back={outcomes[headers[i].toLowerCase()]}
            selectCard={selectCard}
          />
        ))}
      </motion.div>
      <button
        className={styles.button}
        onClick={totalSelected >= 3 ? ((e) => dispatch({ type: "next page" })) : undefined}
        style={{ opacity: `${totalSelected < 3 ? 0 : 1}` }}
      >Done</button>
    </section>
  );
}
