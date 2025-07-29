import { useState } from "react";
import styles from "./Results.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import { motion } from "motion/react";
import { getOutcomes, getOutcomePath } from "../utils";
import ReversibleCard from "./ReversibleCard";

const headers = ["prediction", "signs", "advice"];


export default function Results() {
  const [totalSelected, setTotalSelected] = useState(0);
  const pageData = usePageData();
  const dispatch = usePageDispatch();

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
            front={`/assets/${headers[i]}.svg`}
            back={getOutcomePath(pageData.answers, headers[i])}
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
