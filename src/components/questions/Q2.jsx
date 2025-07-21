import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import styles from "./Q2.module.css";
import { useRef, useState } from "react";

function Card({ text, imageName }) {
  const assetPath = "src/assets";
  return (
    <article>
      <img src={`${assetPath}/${imageName}`} alt="" />
      <p className={styles.choice}>{text}</p>
    </article>
  )
}

export default function Q2() {
  const swiperRef = useRef();
  const [bgStart, setBgStart] = useState("rgba(53,83,235,0.3)");
  const [bgEnd, setBgEnd] = useState("rgb(16,35,158)");

  const frameBg = "center / contain no-repeat url('src/assets/carouselframe@72x 1.svg')";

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

  return (
    <section>
      <section className={styles.hor}>
        <div
          class={styles.arrowLeft}
          onClick={() => swiperRef.current.slidePrev()}
          style={{
            opacity: `${swiperRef.current.activeIndex > 0 ? 1 : 0}`
          }}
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
              el: `${styles.swiperPagination}`,
            }}
            modules={[Pagination]}
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            onSlideChange={(swiper) => {
              setBgStart(data[swiper.activeIndex].bgStart);
              setBgEnd(data[swiper.activeIndex].bgEnd);
            }}
          >
            {data.map((card) => (<SwiperSlide><Card text={card.text} imageName={card.imageName} /></SwiperSlide>))}
          </Swiper>
        </section>
        <div
          class={styles.arrowRight}
          style={{
            opacity: `${swiperRef.current.activeIndex < data.length - 1 ? 1 : 0}`
          }}
          onClick={() => swiperRef.current.slideNext()}
        ></div>
      </section>
      <section className={styles.ver}>
        <section className={styles.swiperPagination}></section>
      </section>
    </section>
  );
}
