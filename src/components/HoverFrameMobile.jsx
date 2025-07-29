import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";
import styles from "./questions/Q3.module.css";
import carouStyles from "./questions/Q2.module.css";
import { useState } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import useSound from "use-sound";
import glitterSound from "../assets/glitter.wav";

import "swiper/css";
import "swiper/css/effect-fade";

import { useRef } from "react";

export default function HoverFrameMobile() {
  const dispatch = usePageDispatch();
  const pageData = usePageData();
  const swiperRef = useRef();
  const [activeIndex, setActiveIndex] = useState(-1);
  const [playGlitter] = useSound(glitterSound);

  const questionData = data.questions[pageData.currentPage - 2];

  const question = data.questions[pageData.currentPage - 2].content;
  const leftAfter = questionData.answers[0].after;
  const rightAfter = questionData.answers[1].after;

  return (
    <>
      <motion.p
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {question}
      </motion.p>
      <section className={carouStyles.hor}>
        <div
          className={carouStyles.arrowLeft}
          style={{
            opacity: `${activeIndex > 0 ? 1 : 0}`
          }}
          onClick={() => swiperRef.current.slidePrev()}
        ></div>
        <section className={styles.carouselContainer}>
          <section className={styles.frame}></section>
          <Swiper
            onSwiper={(swiper) => { swiperRef.current = swiper; setActiveIndex(swiper.activeIndex); }}
            onSlideChange={(swiper) => { setActiveIndex(swiper.activeIndex); }}
          >
            <SwiperSlide>
              <img src={leftAfter} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={rightAfter} />
            </SwiperSlide>
          </Swiper>
        </section>
        <div
          className={carouStyles.arrowRight}
          style={{
            opacity: `${activeIndex < 1 ? 1 : 0}`
          }}
          onClick={() => swiperRef.current.slideNext()}
        ></div>
      </section>
      <section className="button-row">
        <button onClick={() => { playGlitter(); dispatch({ type: "add answer", answer: activeIndex }); dispatch({ type: "next page" }); }}>Select</button>
      </section>
    </>
  )
}
