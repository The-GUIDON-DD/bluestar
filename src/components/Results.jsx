import { useState } from "react";
import useSound from "use-sound";
import cardHover from "../assets/hoverCard.wav";
import cardTurn from "../assets/cardTurn.wav";
import styles from "./Results.module.css";
import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";
import { FiInstagram } from "react-icons/fi";
import { FaFacebookF, FaFacebookMessenger } from "react-icons/fa";
import { FaXTwitter, FaTiktok } from "react-icons/fa6";
import { IconContext } from "react-icons";
import { motion } from "motion/react";
import { FacebookShareButton, FacebookMessengerShareButton } from "react-share";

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


function ReversibleCard({ front, back, selectedClass, selectCard }) {
  const [isFront, setIsFront] = useState(true);
  const [playHover] = useSound(cardHover);
  const [playTurn] = useSound(cardTurn);

  return (
    <div className={`${styles.cardWrapper} ${selectedClass}`} onMouseEnter={() => { if (selectedClass == styles.default) { playHover() } }}>
      <article
        className={`${styles.card} ${isFront ? styles.front : styles.back}`}
        onClick={selectedClass != styles.default ? undefined : (e) => { playTurn(); selectCard(); setIsFront(selectedClass != styles.selected); }}
      >
        <div className={`${styles.cardFront} ${styles.cardSide}`}>
          <h2>{front}</h2>
        </div>
        <div className={`${styles.cardBack} ${styles.cardSide}`}>
          <p>{back}</p>
        </div>
      </article>
    </div>
  );
}


export function SharePage() {
  const pageData = usePageData();
  const shareUrl = "https://bluestar.theguidon.com";
  const title = "BlueStar Forecast";

  return (
    <>
      <section className={styles.results}>
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75 }}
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
          {[0, 1, 2].map((i) => (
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
              <FacebookMessengerShareButton url={shareUrl}>
                <FaFacebookMessenger />
              </FacebookMessengerShareButton>
            </IconContext.Provider>
          </section>
        </section>
      </section >
      <motion.footer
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
      </motion.footer>
    </>
  );
}


export function Results() {
  const [selectedCard, setSelectedCard] = useState(-1);
  const pageData = usePageData();
  const dispatch = usePageDispatch();
  const [playTurn] = useSound(cardTurn);

  function selectedClass(i) {
    if (selectedCard == -1) {
      return styles.default;
    }

    return selectedCard == i ? styles.selected : styles.unselected
  }

  return (
    <section className={styles.results}>
      <div className={styles.headers}>
        <div className={styles.centerHeader}>
          <h1
            className={styles.results}
            style={{ opacity: `${selectedCard == -1 ? 1 : 0}` }}
          >Results</h1>
        </div>
        {[0, 1, 2].map((i) => (
          <div className={styles.centerHeader}>
            <h1
              className={styles.results}
              style={{ opacity: `${selectedCard == i ? 1 : 0}` }}
            >{headers[i]}</h1>
          </div>
        ))}
      </div>
      <p
        style={{
          opacity: `${selectedCard == -1 ? 1 : 0}`,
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
            selectedClass={selectedClass(i)}
            selectCard={(e) => setSelectedCard(i)}
          />
        ))}
      </motion.div>
      {selectedCard != -1 && <button className={styles.button}
        onClick={((e) => { playTurn(); setSelectedCard(-1) })}
      >Back to results</button>}
      {selectedCard == -1 && <button className={styles.button}
        onClick={((e) => dispatch({ type: "next page" }))}
      >Done</button>}
    </section>
  );
}

export default function ResultShare() {
  const pageData = usePageData();

  if (pageData.currentPage - 2 == data.questions.length) {
    return <Results />
  } else {
    return <SharePage />
  }
}
