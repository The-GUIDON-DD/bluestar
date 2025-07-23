import useSound from 'use-sound'
import whoosh from "../assets/whoosh.wav";
import whooshReverse from "../assets/whoosh-reverse.wav";
import { motion } from "motion/react";
import styles from "./Home.module.css";
import { useContext } from 'react';
import { PageDispatchContext } from '../PageContext';

export default function Home() {
  const [playWhoosh] = useSound(whoosh);
  const [playWhooshReverse] = useSound(whooshReverse);

  const dispatch = useContext(PageDispatchContext);

  return (
    <>
      <audio loop autoPlay>
        <source src="src/assets/bluestar.wav" type="audio/wav" />
      </audio>
      <img class="vant-logo" src="src/assets/LogoDark.svg" alt="" />
      <motion.img
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        src="src/assets/Asset 37@72x 2.svg"
        alt=""
        className={styles.cloud1}
      />
      <motion.img
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        src="src/assets/Asset 33@72x 2.svg"
        alt=""
        className={styles.cloud2} />
      <motion.img
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        src="src/assets/Asset 34@72x 1.svg"
        alt=""
        className={styles.cloud3}
      />
      <motion.img
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        src="src/assets/Asset 36@72x 1.svg"
        alt=""
        className={styles.cloud4}
      />
      <motion.img
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        src="src/assets/Asset 33@72x 3.svg"
        alt=""
        className={styles.cloud5}
      />
      <section>
        <p>The stars are aligning, and the signs are speaking—are you ready to listen? BlueStar taps into your energy and uses it to give you a glimpse of what’s to come. From unexpected encounters to lucky breaks, your guide to the near future is written in the stars; but it's up to you to connect them.</p>
        <p>Are you up for this cosmic journey?</p>
      </section>
      <div id="homeGraphic">
        <img class="pulsing-light" src="src/assets/s1@72x 1.svg" alt="" />
      </div>
      <div className={styles.nextPage} onClick={goToNextPage} onMouseEnter={playWhoosh} onMouseLeave={playWhooshReverse}>
        <motion.img
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          src="src/assets/Asset 33@72x 1.svg"
          alt=""
          className={styles.cloud6} />
        <motion.img
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          src="src/assets/Asset 35@72x 1.svg"
          alt=""
          className={styles.cloud7} />
        <motion.img
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          src="src/assets/Asset 37@72x 1.svg"
          alt=""
          className={styles.cloud8} />
        <button onClick={() => dispatch({ type: "next page" })}>Let's go!</button>
      </div>
    </>
  )
}
