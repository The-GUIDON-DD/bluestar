import { createRef, useRef, useState } from "react";
import { useScreenshot, createFileName } from "use-react-screenshot";
import useSound from "use-sound";
import cardHover from "../assets/hoverCard.wav";
import cardTurn from "../assets/cardTurn.wav";
import styles from "./Results.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";
import { FiInstagram } from "react-icons/fi";
import { FaFacebookF, FaFacebookMessenger, FaSave } from "react-icons/fa";
import { FaXTwitter, FaTiktok } from "react-icons/fa6";
import { MdOutlineSaveAlt } from "react-icons/md";
import { IconContext } from "react-icons";
import { AnimatePresence, motion } from "motion/react";
import { FacebookShareButton, FacebookMessengerShareButton } from "react-share";
import { useMediaQuery } from "react-responsive";
import { shareOnMobile } from "react-mobile-share";

const headers = ["Prediction", "Signs", "Advice"];

function max(arr) {
  let maxElem = arr[0];

  for (const elem of arr) {
    if (elem > maxElem) { maxElem = elem; }
  }

  return maxElem;
}

function maxCategory(categories, pageData) {
  let maxElem = categories[0];

  for (const cat of categories) {
    if (max(pageData.scores[cat]) > max(pageData.scores[maxElem])) {
      maxElem = cat;
    }
  }

  return maxElem;
}

function calculateResult(pageData) {
  const categories = ["friends", "love", "acads", "career", "family"];
  const highestCategory = maxCategory(categories, pageData);
  const highestIndex = pageData.scores[highestCategory][1] > pageData.scores[highestCategory][0] ? 1 : 0;
  return data.outcomes[highestCategory][highestIndex];
}

function Card({ text }) {
  return (
    <article className={`${styles.card} ${styles.resultCard}`}>
      <p>{text}</p>
    </article>
  );
}


function ReversibleCard({ front, back, selectCard }) {
  const [isFront, setIsFront] = useState(true);
  const [playHover] = useSound(cardHover);
  const [playTurn] = useSound(cardTurn);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75 }}
      className={`${styles.cardWrapper} ${isFront ? styles.default : styles.selected}`} onMouseEnter={() => playHover()}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={!isFront ? undefined : (e) => { playTurn(); selectCard(); setIsFront(!isFront); }}
      >
        <div className={`${styles.cardFront} ${styles.cardSide}`}>
          <h2>{front}</h2>
        </div>
        <div className={`${styles.cardBack} ${styles.cardSide}`}>
          <p>{back}</p>
        </div>
      </article>
    </motion.div>
  );
}

export function MobileResults() {
  const [totalSelected, setTotalSelected] = useState(0);
  const pageData = usePageData();
  const dispatch = usePageDispatch();

  function selectCard() {
    setTotalSelected(totalSelected + 1);
  }

  return (
    <section className={styles.results}>
      <h1
        className={styles.results}
      >Results</h1>
      <AnimatePresence mode="popLayout" propagate>
        {totalSelected < 3 &&
          <ReversibleCard
            key={totalSelected}
            front={headers[totalSelected]}
            back={calculateResult(pageData)[headers[totalSelected].toLowerCase()]}
            selectCard={() => { }}
          />
        }
        {totalSelected >= 2 && (
          <motion.button
            onClick={() => dispatch({ type: "next page" })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >Done</motion.button>
        )}
        {totalSelected < 2 &&
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={selectCard}
          >Next</motion.button>
        }
      </AnimatePresence>
    </section>
  );
}


export function SharePage() {
  const pageData = usePageData();
  const shareUrl = "https://bluestar-seven.vercel.app";
  const title = "BlueStar Forecast";
  const [image, takeScreenshot] = useScreenshot({
    type: "image/jpeg",
    quality: 1.0
  });

  const isMobile = useMediaQuery({ query: "(max-width: 827px)" })
  const showMobileButton = useMediaQuery({ query: "(max-width: 768px)" });

  const download = (image, { name = "Your BlueStar Forecast", extension = "jpg" } = {}) => {
    const a = document.createElement("a");
    a.href = image;
    a.download = createFileName(extension, name);
    a.click();
  }

  function downloadResult() {
    takeScreenshot(document.getElementsByTagName("body")[0]).then(download);
  }

  function MobileCardDisplay() {
    return (
      <section className={styles.mobileShareCards}>
        <Card text={calculateResult(pageData)[headers[0].toLowerCase()]} />
        <section>
          <Card text={calculateResult(pageData)[headers[1].toLowerCase()]} />
          <Card text={calculateResult(pageData)[headers[2].toLowerCase()]} />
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
        >The stars have spoken and your fate has unfolded, but always<br />remember that this forecast is simply a guide.<br />The power to shape your future remains ultimately yours.</motion.p>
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
              text={calculateResult(pageData)[headers[i].toLowerCase()]}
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
          <section className={styles.shareButtons}>
            <IconContext.Provider value={{ color: "white" }}>
              <FacebookShareButton url={shareUrl}>
                <FaFacebookF />
              </FacebookShareButton>
              <FacebookMessengerShareButton url={shareUrl} appId={import.meta.env.VITE_FB_APP_ID}>
                <FaFacebookMessenger />
              </FacebookMessengerShareButton>
              <div onClick={downloadResult}>
                <MdOutlineSaveAlt />
              </div>
            </IconContext.Provider>
          </section>
          {showMobileButton && <button
            className={styles.mobileShare}
            onClick={() => {
              takeScreenshot(document.getElementsByTagName("body")[0]);
              navigator.share({
                text: "Check out BlueStar Forecast",
                url: "https://bluestar-seven.vercel.app",
                title: "BlueStar Forecast",
                images: [image],
              });
            }}
          >Share</button>}
        </section>
      </section >
      {!isMobile && <motion.footer
        className={styles.resultsFooter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: .5 }}
      >
        <p style={{ marginRight: 16 }}>More from Vantage Magazine</p>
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


export function Results() {
  const [totalSelected, setTotalSelected] = useState(0);
  const pageData = usePageData();
  const dispatch = usePageDispatch();
  const [playTurn] = useSound(cardTurn);

  function selectCard() {
    setTotalSelected(totalSelected + 1);
  }

  return (
    <section className={styles.results}>
      <h1
        className={styles.results}
      >Results</h1>
      <p
        style={{
          transition: "opacity ease-in-out 500ms",
        }}
      >
        Click each card to view
      </p>
      <motion.div
        className={styles.container}
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75 }}
      >
        {[0, 1, 2].map((i) => (
          <ReversibleCard key={i}
            front={headers[i]}
            back={calculateResult(pageData)[headers[i].toLowerCase()]}
            selectCard={selectCard}
          />
        ))}
      </motion.div>
      <button
        className={styles.button}
        onClick={totalSelected >= 3 ? ((e) => dispatch({ type: "next page" })) : undefined}
        style={{ opacity: `${totalSelected < 3 ? 0 : 1}` }}
      >Done</button>
    </section>
  );
}

export default function ResultShare() {
  const pageData = usePageData();
  const isMobile = useMediaQuery({ query: "(max-width: 859px)" });

  if (pageData.currentPage - 2 == data.questions.length) {
    return isMobile ? <MobileResults /> : <Results />;
  } else {
    return <SharePage />
  }
}
