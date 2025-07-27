import useSound from 'use-sound'
import whoosh from "../assets/whoosh.wav";
import whooshReverse from "../assets/whoosh-reverse.wav";
import { motion, AnimatePresence } from "motion/react";
import styles from "./Home.module.css";
import { useContext } from 'react';
import { usePageDispatch } from '../PageContext';

export default function Home() {
  const [playWhoosh] = useSound(whoosh);
  const [playWhooshReverse] = useSound(whooshReverse);

  const dispatch = usePageDispatch();

  return (
    <>
      <img className={styles.vantLogo} src="/assets/Logo.svg" alt="" />
      <section className={styles.intro}>
        <p>The stars are aligning, and the signs are speaking—are you ready to listen? BlueStar taps into your energy and uses it to give you a glimpse of what’s to come. From unexpected encounters to lucky breaks, your guide to the near future is written in the stars; but it's up to you to connect them.</p>
        <p>Are you up for this cosmic journey?</p>
      </section>
      <img className={styles.pulsingLight} src="assets/s1@72x 1.svg" alt="" />
      <div className={styles.nextPage} onClick={() => dispatch({ type: "next page" })} onMouseEnter={playWhoosh} onMouseLeave={playWhooshReverse}>
        <AnimatePresence>
          <img src="/assets/Clouds/Asset 33@72x 1.svg" className={styles.cloud6} />
          <img src="/assets/Clouds/Asset 37@72x 1.svg" className={styles.cloud7} />
        </AnimatePresence>
        <button>Let's go!</button>
      </div>
      <footer>
        <p style={{ textAlign: "left" }}>Written by Rozz Lapitan and Audrey Ruiz. Designed by Shami Sawalha. Developed by Cheska Huang.</p>
      </footer>
    </>
  )
}
