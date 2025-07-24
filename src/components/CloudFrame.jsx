import { usePageData } from "../PageContext";
import data from "../data/data.json";
import styles from "./CloudFrame.module.css";

export default function CloudFrame() {
  // bg overlay with clouds
  // i wanna die

  const pageData = usePageData();
  const clouds = data.clouds[pageData.currentPage];

  return (
    <div className={styles.cloudFrame}>
      {clouds.map((cloud, ix) => (
        <img
          className={styles.cloud}
          key={ix}
          src={`${cloud.path}`}
          style={{
            top: cloud.top,
            left: cloud.left,
          }}
        />
      ))}
    </div>
  );
}
