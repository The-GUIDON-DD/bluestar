import { usePageData } from "../PageContext";
import { FiInstagram } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter, FaTiktok } from "react-icons/fa6";
import { IconContext } from "react-icons";
import { useMediaQuery } from "react-responsive";
import { getOutcomes, getFileName, getOutcomePath } from "../utils";
import { motion } from "motion/react";
import styles from "./Results.module.css";

const headers = ["prediction", "signs", "advice"];

function Card({ bgImage }) {
  return (
    <article className={`${styles.card} ${styles.resultCard}`} style={{ background: `center / contain no-repeat url(${bgImage})` }}>
    </article>
  );
}

export default function SharePage() {
  const pageData = usePageData();
  const title = "BlueStar Forecast";

  const isMobile = useMediaQuery({ query: "(max-width: 827px)" })
  const outcomes = getOutcomes(pageData.answers);

  const download = () => {
    const a = document.createElement("a");
    a.href = `/results/${getFileName(pageData.answers)}`;
    a.download = "BlueStar Forecast.png";
    a.click();
  }

  function onShare() {
    if (navigator.share && navigator.canShare) {
      fetch(`/results/${getFileName(pageData.answers)}`)
        .then((image) => image.blob())
        .then(blob => {
          const shareData = {
            title: title,
            files: [new File([blob], "BlueStar Forecast.png", { type: blob.type })]
          }
          if (navigator.canShare(shareData)) {
            navigator.share(shareData);
          } else {
            download();
          }
        })
    } else {
      download();
    }
  }

  function MobileCardDisplay() {
    return (
      <section className={styles.mobileShareCards}>
        <Card bgImage={getOutcomePath(pageData.answers, headers[0])} />
        <section>
          <Card bgImage={getOutcomePath(pageData.answers, headers[1])} />
          <Card bgImage={getOutcomePath(pageData.answers, headers[2])} />
        </section>
      </section>
    );
  }

  return (
    <>
      <section className={styles.results}>
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75 }}
          style={{ maxWidth: "90vw" }}
        >The stars have spoken<br />and your fate has unfolded, but always<br />remember that this forecast is simply a guide.<br />The power to shape your future<br />remains ultimately yours.</motion.p>
        <motion.div
          className={styles.container}
          style={{
            marginTop: 0,
          }}
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.5 }}
        >
          {isMobile ? <MobileCardDisplay /> : [0, 1, 2].map((i) => (
            <Card key={i}
              bgImage={getOutcomePath(pageData.answers, headers[i])}
            />
          ))}
        </motion.div>
        <section
          className={styles.shareArea}
        >
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75 }}
          >Do these messages resonate with you? Share this forecast and invite your friends to try their luck!</motion.p>
          <button
            className={styles.mobileShare}
            onClick={onShare}
          >Share</button>
        </section>
      </section >
      {!isMobile && <motion.footer
        className={styles.resultsFooter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: .5 }}
      >
        <p style={{ marginRight: 16 }}>More from</p>
        <img src="/assets/Logo.svg" />
        <IconContext.Provider value={{ color: "white" }}>
          <a href="https://www.instagram.com/VantMag/">
            <FiInstagram />
          </a>
          <a href="https://www.facebook.com/VantMag/">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com/VantMag/">
            <FaXTwitter />
          </a>
          <a href="https://www.tiktok.com/@vantmag/">
            <FaTiktok />
          </a>
        </IconContext.Provider>
      </motion.footer>}
    </>
  );
}
