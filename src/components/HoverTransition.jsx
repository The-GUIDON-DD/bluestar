import styles from "./HoverTransition.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import { motion } from "motion/react";
import useSound from "use-sound";
import glitterSound from "../assets/glitter.wav";
import data from "../data/data.json";

/**
 * Like the Sun component in Q1. A component that changes its
 * image when hovered on.
 */
export default function HoverTransition({ before, after, ix, darkStyles, lightStyles }) {
  const dispatch = usePageDispatch();
  const pageData = usePageData();
  const [playGlitter] = useSound(glitterSound);

  function selectChoice(ix) {
    playGlitter();
    dispatch({ type: "add answer", answer: ix });
    dispatch({ type: "next page" });
  }

  return (
    <motion.div
      className={styles.frame}
      onClick={() => selectChoice(ix)}
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (ix * 0.5) }}
    >
      <div
        className={styles.before}
        style={{ background: `center / contain no-repeat url("${before}")`, ...darkStyles }}
      ></div>
      <div
        className={styles.after}
        style={{ background: `center / contain no-repeat url("${after}")`, ...lightStyles }}
      ></div>
    </motion.div>
  );
}
