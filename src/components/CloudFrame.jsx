import { usePageData } from "../PageContext";
import { easeInOut, motion } from "motion/react";
import data from "../data/data.json";
import styles from "./CloudFrame.module.css";
import { AnimatePresence } from "motion/react";

export default function CloudFrame() {
  // bg overlay with clouds
  // i wanna die

  const pageData = usePageData();
  const clouds = data.clouds[pageData.currentPage];
  const delays = [0, 1, 2, 3];

  return (
    <div className={styles.cloudFrame}>
      <AnimatePresence>
        {clouds.map((cloud, ix) => (
          <motion.img
            className={styles.cloud}
            key={`q-${pageData.currentPage}-${ix}`}
            src={`${cloud.path}`}
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.5, ease: easeInOut }}
            style={{
              top: cloud.top,
              left: cloud.left,
              animation: `3s ease-inout ${delays[Math.floor(Math.random() * delays.length)]}s infinite alternate bob`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
