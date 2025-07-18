import styles from "./HoverTransition.module.css";

/**
 * Like the Sun component in Q1. A component that changes its
 * image when hovered on.
 */
export default function HoverTransition({ before, after }) {
  return (
    <div className={styles.frame}>
      <div
        className={styles.before}
        style={{ background: `center / contain no-repeat url("${before}")` }}
      ></div>
      <div
        className={styles.after}
        style={{ background: `center / contain no-repeat url("${after}")` }}
      ></div>
    </div>
  );
}
