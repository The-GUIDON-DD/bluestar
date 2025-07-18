import styles from "./Q3.module.css";

// TODO: reuse this component for Q7
// TODO: handle hover with js instead
export default function Q3() {
  return (
    <section>
      <div className={styles.frame}></div>
      <div className={styles.choices}>
        <div className={`mind ${styles.choicewrapper}`}>
          <div className={styles.hover}></div>
          <div className={styles.dark}>
            <div className={styles.overlay}></div>
            <img src="src/assets/Asset 53@72x 1-1.svg" alt="" />
          </div>
          <div className={styles.content}>
            <img src="src/assets/Asset 53@72x 1.svg" alt="" />
          </div>
        </div>
        <div className={`heart ${styles.choicewrapper}`}>
          <div className={styles.hover}></div>
          <div className={styles.dark}>
            <div className={styles.overlay}></div>
            <img src="src/assets/Asset 52@72x 2-1.svg" alt="" />
          </div>
          <div className={styles.content}>
            <img src="src/assets/Asset 52@72x 2.svg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
