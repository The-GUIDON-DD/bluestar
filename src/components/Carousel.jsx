import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import data from "../data/data.json";
import styles from "./questions/Q2.module.css";
import { useContext, useRef, useState } from "react";
import { usePageData, usePageDispatch } from "../PageContext";

function Card({ text, imagePath, showText, maxWidth }) {
  const pageData = usePageData();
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


  const frameBg = `center / 100% 100% no-repeat url(${questionData.frame})`;
  const cardHeight = questionData.cardHeight;
  const cardWidth = questionData.cardWidth;

  function selectChoice(i) {

    const choice = questionData.answers[i];

    dispatch({ type: "add score", scores: choice });
    dispatch({ type: "next page" });
  }

  return (
    <section className={styles.container}>
      <section className={styles.hor}>
        <div
          className={styles.arrowLeft}
          onClick={() => swiperRef.current.slidePrev()}
        ></div>
        <section
          className={styles.bg}
          style={{
            background: `${frameBg}, linear-gradient(to bottom, var(--bgStart), var(--bgEnd))`,
            "--bgStart": bgStart,
            "--bgEnd": bgEnd,
            height: cardHeight,
            width: cardWidth,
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
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            onSlideChange={(swiper) => {
              setBgStart(questionData.answers[swiper.activeIndex].bgStart);
              setBgEnd(questionData.answers[swiper.activeIndex].bgEnd);
              setCurrentText(questionData.answers[swiper.activeIndex].content);
            }}
          >
            {questionData.answers.map((card) => (<SwiperSlide><Card text={card.content} imagePath={card.imagePath} showText={questionData.textPlacement === "card"} maxWidth={currentQ == 4 ? "45%" : "60%"} /></SwiperSlide>))}
          </Swiper>
        </section>
        <div
          className={styles.arrowRight}
          onClick={() => swiperRef.current.slideNext()}
        ></div>
      </section>
      <section className={styles.ver}>
        {questionData.textPlacement === "banner" &&
          (<section className={styles.banner}>
            <p>{currentText}</p>
          </section>)}
        <section className={styles.swiperPagination}></section>
        <button className={styles.button} onClick={() => selectChoice(swiperRef.current.activeIndex)}>Select</button>
      </section>
    </section>
  );
}
