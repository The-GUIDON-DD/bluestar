import styles from "./Q3.module.css";
import { useEffect, useState } from "react";

export default function HoverFrame(leftBefore, leftAfter, rightBefore, rightAfter) {
  const [isRightHover, setRightHover] = useState(false);
  const [isLeftHover, setLeftHover] = useState(false);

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
    if (x < (frame.width / 2)) {
      console.log("Left clicked");
    } else {
      console.log("Right clicked");
    }
  }

  return (
    <section onClick={clickIsLeftRight}>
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
