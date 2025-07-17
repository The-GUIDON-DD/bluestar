import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import styles from "./Q2.module.css";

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
  const data = [
    {
      text: "The Good",
      imageName: "the-good.svg"
    },
    {
      text: "The Great",
      imageName: "the-great.svg"
    },
    {
      text: "The Fun",
      imageName: "the-fun.svg"
    },
    {
      text: "The Loved",
      imageName: "the-loved.svg"
    }
  ];

  return (
    <>
      <Swiper pagination={true} modules={[Pagination]} className={styles.swiper}>
        {data.map((card) => (<SwiperSlide><Card text={card.text} imageName={card.imageName} /></SwiperSlide>))}
      </Swiper>
    </>
  );
}
