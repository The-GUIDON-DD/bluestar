import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import data from "../data/data.json";
import styles from "./Q2.module.css";
import { useContext, useRef, useState } from "react";
import { PageContext, PageDispatchContext } from "../PageContext";

function Card({ text, imageName, showText }) {
  const assetPath = "src/assets";
  return (
    <article>
      <img src={`${assetPath}/${imageName}`} alt="" />
      {showText && <p className={styles.choice}>{text}</p>}
    </article>
  )
}

export default function Carousel() {
  const swiperRef = useRef();
  const [bgStart, setBgStart] = useState("rgba(53,83,235,0.3)");
  const [bgEnd, setBgEnd] = useState("rgb(16,35,158)");
  const [bannerText, setBannerText] = useState(data[0].text);
  const [textVisible, setTextVisible] = useState(true);
  const pageData = useContext(PageContext);
  const dispatch = useContext(PageDispatchContext);

  const questionData = data.questions[pageData.current];

  const frameBg = `center / contain no-repeat url(${questionData.frame})`;

  function selectChoice(i) {

    const choice = questionData.answers[i];

    dispatch({ type: "add score", scores: choice });
    dispatch({ type: "next page" });
  }

  /*
  const data = [
    {
      text: "The Good",
      imageName: "the-good.svg",
      bgStart: "rgba(53, 83, 235, 0.3)",
      bgEnd: "rgb(16, 35, 158)"
    },
    {
      text: "The Great",
      imageName: "the-great.svg",
      bgStart: "rgba(154, 89, 192, 0.3)",
      bgEnd: "rgb(40, 8, 64)"
    },
    {
      text: "The Fun",
      imageName: "the-fun.svg",
      bgStart: "rgba(192, 159, 89, 0.3)",
      bgEnd: "rgb(94, 71, 20)"
    },
    {
      text: "The Loved",
      imageName: "the-loved.svg",
      bgStart: "rgba(192, 89, 147, 0.3)",
      bgEnd: "rgb(94, 14, 50)"
    }
  ];
  */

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
              setBgStart(data[swiper.activeIndex].bgStart);
              setBgEnd(data[swiper.activeIndex].bgEnd);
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
            <p className={`${!textVisible && styles.hide}`}>${questionData.answers[swiperRef.current.activeIndex].content}</p>
          </section>)}
        <section className={styles.swiperPagination}></section>
        <button onClick={() => selectChoice(swiperRef.current.activeIndex)}>Select</button>
      </section>
    </section>
  );
}
