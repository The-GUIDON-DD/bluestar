import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import data from "../data/data.json";
import styles from "./Q2.module.css";
import { useContext, useRef, useState } from "react";
import { PageContext, PageDispatchContext } from "../PageContext";

function Card({ text, imagePath, showText }) {
  return (
    <article>
      <img src={`${imagePath}`} alt="" />
      {showText && <p className={styles.choice}>{text}</p>}
    </article>
  )
}

export default function Carousel() {
  const swiperRef = useRef();
  const [bgStart, setBgStart] = useState("rgba(53,83,235,0.3)");
  const [bgEnd, setBgEnd] = useState("rgb(16,35,158)");
  const pageData = useContext(PageContext);
  const dispatch = useContext(PageDispatchContext);

  const questionData = data.questions[pageData.current];

  const frameBg = `center / contain no-repeat url(${questionData.frame})`;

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
            "--bgEnd": bgEnd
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
            }}
          >
            {questionData.answers.map((card) => (<SwiperSlide><Card text={card.content} imageName={card.imageName} showText={questionData.placement === "card"} /></SwiperSlide>))}
          </Swiper>
        </section>
        <div
          className={styles.arrowRight}
          onClick={() => swiperRef.current.slideNext()}
        ></div>
      </section>
      <section className={styles.ver}>
        {questionData.placement === "banner" &&
          (<section className={styles.banner}>
            <p>{questionData.answers[swiperRef.current.activeIndex].content}</p>
          </section>)}
        <section className={styles.swiperPagination}></section>
        <button onClick={() => selectChoice(swiperRef.current.activeIndex)}>Select</button>
      </section>
    </section>
  );
}
