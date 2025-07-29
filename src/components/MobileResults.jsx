import { useState } from "react";
import styles from "./Results.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import { AnimatePresence, motion } from "motion/react";
import { getOutcomes } from "../utils";
import ReversibleCard from "./ReversibleCard";

const headers = ["Prediction", "Signs", "Advice"];

export default function MobileResults() {
  const [totalSelected, setTotalSelected] = useState(0);
  const pageData = usePageData();
  const outcomes = getOutcomes(pageData.answers);
  const dispatch = usePageDispatch();

  function selectCard() {
    setTotalSelected(totalSelected + 1);
  }

  return (
    <section className={styles.results}>
      <h1
        className={styles.results}
      >Results</h1>
      <AnimatePresence mode="popLayout" propagate>
        {totalSelected < 3 &&
          <ReversibleCard
            key={totalSelected}
            front={headers[totalSelected]}
            back={outcomes[headers[totalSelected].toLowerCase()]}
            selectCard={() => { }}
          />
        }
        {totalSelected >= 2 && (
          <motion.button
            onClick={() => dispatch({ type: "next page" })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >Done</motion.button>
        )}
        {totalSelected < 2 &&
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={selectCard}
          >Next</motion.button>
        }
      </AnimatePresence>
    </section>
  );
}

