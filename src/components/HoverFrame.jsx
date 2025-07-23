import { PageContext, PageDispatchContext } from "../PageContext";
import data from "../data/data.json";
import styles from "./questions/Q3.module.css";
import { useContext, useEffect, useState } from "react";

export default function HoverFrame() {
  const [isRightHover, setRightHover] = useState(false);
  const [isLeftHover, setLeftHover] = useState(false);

  const dispatch = useContext(PageDispatchContext);
  const pageData = useContext(PageContext);

  const questionData = data.questions[pageData.currentPage];

  const includeText = questionData.includeText;
  const leftBefore = questionData.answers[0].before;
  const leftAfter = questionData.answers[0].after;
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
    const choices = data.questions[pageData.currentPage].answers;
    if (x < (frame.width / 2)) {
      dispatch({ type: "add score", scores: choices[0] });
    } else {
      dispatch({ type: "add score", scores: choices[1] });
    }

    dispatch({ type: "next page" });
  }

  return (
    <section className={styles.hoverFrame} onClick={clickIsLeftRight}>
      <div className={styles.frame}></div>
      <div className={styles.choices}>
        <div
          className={`${styles.mind} ${styles.choicewrapper}`}
        >
          <div className={styles.dark}>
            <div className={styles.overlay}></div>
            <img src={leftBefore} alt="" />
          </div>
          <div className={`${isLeftHover ? styles.visible : styles.invisible} ${styles.content}`}>
            <img src={leftAfter} alt="" />
          </div>
        </div>
        <div className={`${styles.heart} ${styles.choicewrapper}`}>
          <div className={styles.dark}>
            <div className={styles.overlay}></div>
            <img src={rightBefore} alt="" />
          </div>
          <div className={`${isRightHover ? styles.visible : styles.invisible} ${styles.content}`}>
            <img src={rightAfter} alt="" />
          </div>
        </div>
      </div>
    </section >
  );
}
