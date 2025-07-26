import { useMediaQuery } from "react-responsive";
import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";
import styles from "./questions/Q3.module.css";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import "swiper/css";
import "swiper/css/effect-fade";

export default function HoverFrame() {
  const [isRightHover, setRightHover] = useState(false);
  const [isLeftHover, setLeftHover] = useState(false);

  const dispatch = usePageDispatch();
  const pageData = usePageData();

  const isMobile = useMediaQuery({ query: '(max-width: 592px)' });

  const questionData = data.questions[pageData.currentPage - 2];

  const question = data.questions[pageData.currentPage - 2].content;
  const leftText = questionData.answers[0].content;
  const leftBefore = questionData.answers[0].before;
  const leftAfter = questionData.answers[0].after;
  const rightText = questionData.answers[1].content;
  const rightBefore = questionData.answers[1].before;
  const rightAfter = questionData.answers[1].after;

  // cant use onhover because its not updating fast enough
  // so we have to use a useEffect
  useEffect(() => {
    function isLeftRight(e) {
      const frame = document.getElementsByClassName(`${styles.frame}`)[0].getBoundingClientRect();
      const x = e.clientX - frame.left;
      if (e.clientX < frame.left || e.clientX > frame.right) {
        setLeftHover(false);
        setRightHover(false);
      } else if (x < (frame.width / 2)) {
        setLeftHover(true);
        setRightHover(false);
      } else {
        setRightHover(true);
        setLeftHover(false);
      }
    }

    window.addEventListener("mousemove", isLeftRight);

    return () => {
      window.removeEventListener("mousemove", isLeftRight);
    }
  }, []);

  function clickIsLeftRight(e) {
    const frame = e.target.getBoundingClientRect();
    const x = e.clientX - frame.left;
    const choices = questionData.answers;
    if (x < (frame.width / 2)) {
      dispatch({ type: "add score", scores: choices[0] });
    } else {
      dispatch({ type: "add score", scores: choices[1] });
    }

    dispatch({ type: "next page" });
  }

  return (
    <>
      <motion.p
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {question}
      </motion.p>
      <section className={styles.hoverFrame} onClick={clickIsLeftRight}>
        <div className={styles.frame}></div>
        <div className={styles.borderWrapper}>
          <div className={styles.middleBorder}></div>
        </div>
        <div className={styles.choices}>
          <div
            className={`${styles.mind} ${styles.choicewrapper}`}
          >
            <div className={styles.dark}>
              <img src={leftBefore} alt="" />
            </div>
            <div className={`${isLeftHover ? styles.visible : styles.invisible} ${styles.content}`}>
              <img src={leftAfter} alt="" />
            </div>
          </div>
          <div className={`${styles.heart} ${styles.choicewrapper}`}>
            <div className={styles.dark}>
              <img src={rightBefore} alt="" />
            </div>
            <div className={`${isRightHover ? styles.visible : styles.invisible} ${styles.content}`}>
              <img src={rightAfter} alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
