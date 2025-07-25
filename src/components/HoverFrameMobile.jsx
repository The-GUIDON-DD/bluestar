import { usePageData, usePageDispatch } from "../PageContext";
import data from "../data/data.json";
import styles from "./questions/Q3.module.css";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";

import { EffectFade, Pagination } from "swiper/modules";
import { useRef } from "react";

export default function HoverFrameMobile() {
  const dispatch = usePageDispatch();
  const pageData = usePageData();
  const swiperRef = useRef();

  const questionData = data.questions[pageData.currentPage - 2];

  const question = data.questions[pageData.currentPage - 2].content;
  const leftText = questionData.answers[0].content;
  const leftBefore = questionData.answers[0].before;
  const leftAfter = questionData.answers[0].after;
  const rightText = questionData.answers[1].content;
  const rightBefore = questionData.answers[1].before;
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
      <Swiper
        className={styles.swiper}
        effect={"fade"}
        modules={[EffectFade]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
      >
        <SwiperSlide className={styles.swiperSlide}>
          {({ isActive }) => (
            <section
              className={styles.swiperFrame}
              style={{
                background: `center /contain no-repeat url(${rightAfter})`,
                opacity: `${isActive ? 1 : 0}`
              }}
            >
              <img src="/assets/Frame 4 Mobile.png" />
            </section>
          )}
        </SwiperSlide>
        <SwiperSlide className={styles.swiperSlide}>
          {({ isActive }) => (
            <section
              className={styles.swiperFrame}
              style={{
                background: `center /contain no-repeat url(${leftAfter})`,
                opacity: `${isActive ? 1 : 0}`
              }}
            >
              <img src="/assets/Frame 4 Mobile.png" />
            </section>
          )}
        </SwiperSlide>
      </Swiper>
      <button onClick={() => { dispatch({ type: "add score", scores: questionData.answers[swiperRef.current.activeIndex] }); dispatch({ type: "next page" }); }}>Select</button>
    </>
  )
}
