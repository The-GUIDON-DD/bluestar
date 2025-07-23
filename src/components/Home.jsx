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
      <img className={styles.vantLogo} src="src/assets/Logo.svg" alt="" />
      <section className={styles.intro}>
        <p>The stars are aligning, and the signs are speaking—are you ready to listen? BlueStar taps into your energy and uses it to give you a glimpse of what’s to come. From unexpected encounters to lucky breaks, your guide to the near future is written in the stars; but it's up to you to connect them.</p>
        <p>Are you up for this cosmic journey?</p>
      </section>
      <div className={styles.homeGraphic}>
        <img className={styles.pulsingLight} src="src/assets/s1@72x 1.svg" alt="" />
      </div>
      <div className={styles.nextPage} onClick={() => dispatch({ type: "next page" })} onMouseEnter={playWhoosh} onMouseLeave={playWhooshReverse}>
        <button onClick={() => dispatch({ type: "next page" })}>Let's go!</button>
      </div>
    </>
  )
}
