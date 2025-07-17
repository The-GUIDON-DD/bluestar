import styles from "../Q1.module.css";

export default function Q1() {
  return (
    <section className={styles.choices}>
      <section className={`${styles.frame} ${styles.sun}`}>
        <div className={styles.light}></div>
        <div className={styles.dark}></div>
      </section>
      <section className={`${styles.frame} ${styles.moon}`}>
        <div className={styles.light}></div>
        <div className={styles.dark}></div>
      </section>
      <section className={`${styles.frame} ${styles.star}`}>
        <div className={styles.light}></div>
        <div className={styles.dark}></div>
      </section>
    </section>
  );
}
