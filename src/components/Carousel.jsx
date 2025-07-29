import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import data from "../data/data.json";
import styles from "./questions/Q2.module.css";
import { useRef, useState } from "react";
import { usePageData, usePageDispatch } from "../PageContext";
import { motion } from "motion/react";
import glitterSound from "../assets/glitter.wav";
import useSound from "use-sound";

function Card({ text, imagePath, showText, maxWidth }) {
  return (
    <article
      className={styles.card}
    >
      <img src={`${imagePath}`} style={{ maxWidth: maxWidth }} alt="" />
      {showText && <p className={styles.choice}>{text}</p>}
    </article>
  )
}

export default function Carousel() {
  const pageData = usePageData();
  const dispatch = usePageDispatch();
  const questionData = data.questions[pageData.currentPage - 2];

  const currentQ = pageData.currentPage - 2;

  const swiperRef = useRef();
  const [bgStart, setBgStart] = useState(questionData.answers[0].bgStart);
  const [bgEnd, setBgEnd] = useState(questionData.answers[0].bgEnd);
  const [currentText, setCurrentText] = useState(questionData.answers[0].content);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [playGlitter] = useSound(glitterSound);


  const frameBg = `center / cover no-repeat url(${questionData.frame})`;
  const cardHeight = questionData.cardHeight;
  const cardWidth = questionData.cardWidth;
  const question = questionData.content;

  function selectChoice(i) {
    playGlitter();
    dispatch({ type: "add answer", answer: i });
    dispatch({ type: "next page" });
  }

  return (
    <>
      <motion.p
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {question}
      </motion.p>
      <motion.section
        className={styles.container}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <section className={styles.hor}>
          <div
            className={styles.arrowLeft}
            style={{
              opacity: `${activeIndex > 0 ? 1 : 0}`
            }}
            onClick={() => swiperRef.current.slidePrev()}
          ></div>
          <section
            className={styles.bg}
            style={{
              background: `${frameBg}, linear-gradient(to bottom, var(--bgStart), var(--bgEnd))`,
              "--bgStart": bgStart,
              "--bgEnd": bgEnd,
              width: cardWidth,
              maxWidth: "70vw",
              aspectRatio: `${cardWidth} / ${cardHeight}`,
              display: "flex",
            }}
          >
            <Swiper
              className={styles.swiper}
              pagination={{
                el: `section.${styles.swiperPagination}`,
                bulletActiveClass: `${styles.paginationBulletActive}`,
                bulletClass: `${styles.paginationBullet}`,
                clickable: true
              }}
              modules={[Pagination]}
              onSwiper={(swiper) => { swiperRef.current = swiper; setActiveIndex(swiper.activeIndex); }}
              onSlideChange={(swiper) => {
                setBgStart(questionData.answers[swiper.activeIndex].bgStart);
                setBgEnd(questionData.answers[swiper.activeIndex].bgEnd);
                setCurrentText(questionData.answers[swiper.activeIndex].content);
                setActiveIndex(swiper.activeIndex);
              }}
            >
              {questionData.answers.map((card) => (<SwiperSlide><Card text={card.content} imagePath={card.imagePath} showText={questionData.textPlacement === "card"} maxWidth={currentQ == 4 ? "45%" : "60%"} /></SwiperSlide>))}
            </Swiper>
          </section>
          <div
            className={styles.arrowRight}
            style={{
              opacity: `${(activeIndex == -1 || activeIndex == questionData.answers.length - 1) ? 0 : 1}`
            }}
            onClick={() => swiperRef.current.slideNext()}
          ></div>
        </section>
        <section className={styles.ver} style={{ maxWidth: `${currentQ == 4 ? '400px' : '100%'}` }}>
          {questionData.textPlacement === "banner" &&
            (<section className={styles.banner} >
              <p>{currentText}</p>
            </section>)}
          <section className={styles.swiperPagination}></section>
          <section className="button-row">
            <button onClick={() => selectChoice(swiperRef.current.activeIndex)}>Select</button>
          </section>
        </section>
      </motion.section >
    </>
  );
}
