import HoverTransition from "./HoverTransition";
import { usePageData, usePageDispatch } from "../PageContext.js";
import hoverRowStyles from "./HoverRow.module.css";
import carouStyles from "./questions/Q2.module.css";
import { motion } from "motion/react";
import data from "../data/data.json";
import { useMediaQuery } from "react-responsive";
import { Swiper, SwiperSlide } from 'swiper/react';

import "swiper/css";
import "swiper/css/effect-fade";

import { EffectFade, Pagination } from "swiper/modules";
import { useRef, useState } from "react";

export default function HoverRow() {

  const isMobile = useMediaQuery({ query: '(max-width: 735px)' });
  const pageData = usePageData();
  const dispatch = usePageDispatch();
  const swiperRef = useRef();
  const [activeIndex, setActiveIndex] = useState(-1);

  const question = data.questions[pageData.currentPage - 2].content;
  const items = data.questions[pageData.currentPage - 2].answers;
  const styles = data.questions[pageData.currentPage - 2].styles;
  const darkStyles = data.questions[pageData.currentPage - 2].darkStyles;
  const lightStyles = data.questions[pageData.currentPage - 2].lightStyles;

  function selectClick(ix) {
    dispatch({
      type: "add answer",
      answer: ix
    });
    dispatch({ type: "next page" });
  }

  if (isMobile) {
    // switch to carousel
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
          <Swiper
            className={hoverRowStyles.swiper}
            pagination={{
              el: `.${hoverRowStyles.pagination}`,
              clickable: true,
              bulletClass: `${hoverRowStyles.bullet}`,
            }}
            effect={"fade"}
            modules={[EffectFade, Pagination]}
            onSwiper={(swiper) => { swiperRef.current = swiper; setActiveIndex(swiper.activeIndex); }}
            onSlideChange={(swiper) => { setActiveIndex(swiper.activeIndex); }}
          >
            {items.map((item) => (
              <SwiperSlide>
                <img src={item.after} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div
            className={carouStyles.arrowRight}
            style={{
              opacity: `${activeIndex < items.length - 1 ? 1 : 0}`
            }}
            onClick={() => swiperRef.current.slideNext()}
          ></div>
        </section>
        <div className={hoverRowStyles.pagination}></div>
        <section className="button-row">
          <button onClick={() => dispatch({ type: "prev page" })}>Back</button>
          <button onClick={() => selectClick(activeIndex)}>Select</button>
        </section>
      </>
    )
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
      <section style={{
        display: "grid",
        gridTemplateColumns: `repeat(${items.length}, 1fr)`,
        width: "80%",
        height: 400,
        ...styles
      }}>
        {items.map((i, ix) => (<HoverTransition key={ix} before={i.before} after={i.after} ix={ix} darkStyles={darkStyles} lightStyles={lightStyles} />))}
      </section>
      <button onClick={() => dispatch({ type: "prev page" })}>Back</button>
    </>
  );
}
