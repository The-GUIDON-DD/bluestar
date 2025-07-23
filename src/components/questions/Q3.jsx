import styles from "./Q3.module.css";
import { useEffect, useState } from "react";

// TODO: make into reusable component
// TODO: handle clicks to select
export default function Q3() {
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
            <img src="src/assets/Asset 53@72x 1-1.svg" alt="" />
          </div>
          <div className={`${isLeftHover ? styles.visible : styles.invisible} ${styles.content}`}>
            <img src="src/assets/Asset 53@72x 1.svg" alt="" />
          </div>
        </div>
        <div
          className={`${styles.heart} ${styles.choicewrapper}`}
        >
          <div className={styles.dark}>
            <div className={styles.overlay}></div>
            <img src="src/assets/Asset 52@72x 2-1.svg" alt="" />
          </div>
          <div className={`${isRightHover ? styles.visible : styles.invisible} ${styles.content}`}>
            <img src="src/assets/Asset 52@72x 2.svg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
