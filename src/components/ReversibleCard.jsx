import { useState } from "react";
import useSound from "use-sound";
import cardTurn from "../assets/cardTurn.wav";
import cardHover from "../assets/hoverCard.wav";
import styles from "./Results.module.css";
import { motion } from "motion/react";

export default function ReversibleCard({ front, back, selectCard }) {
  const [isFront, setIsFront] = useState(true);
  const [playHover] = useSound(cardHover);
  const [playTurn] = useSound(cardTurn);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75 }}
      className={`${styles.cardWrapper} ${isFront ? styles.default : styles.selected}`} onMouseEnter={() => playHover()}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={(e) => { playTurn(); selectCard(); setIsFront(!isFront); }}
      >
        <div className={`${styles.cardFront} ${styles.cardSide}`} style={{ background: `center /contain no-repeat url("${front}")` }}>
        </div>
        <div className={`${styles.cardBack} ${styles.cardSide}`} style={{ background: `center /contain no-repeat url("${back}")` }}>
        </div>
      </article>
    </motion.div>
  );
}
