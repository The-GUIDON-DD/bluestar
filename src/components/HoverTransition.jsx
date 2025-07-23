import styles from "./HoverTransition.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";

/**
 * Like the Sun component in Q1. A component that changes its
 * image when hovered on.
 */
export default function HoverTransition({ before, after, ix }) {
  const dispatch = usePageDispatch();
  const pageData = usePageData();

  const items = data.questions[pageData.currentPage - 2].answers;

  function selectChoice(i) {
    dispatch({ type: "add score", scores: data.questions[pageData.currentPage].answers[i] });
    dispatch({ type: "next page" });
  }

  return (
    <div className={styles.frame} onClick={() => selectChoice(ix)}>
      <div
        className={styles.before}
        style={{ background: `center / contain no-repeat url("${before}")` }}
      ></div>
      <div
        className={styles.after}
        style={{ background: `center / contain no-repeat url("${after}")` }}
      ></div>
    </div>
  );
}
