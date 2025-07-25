import HoverTransition from "./HoverTransition";
import { usePageData } from "../PageContext.js";
import { motion } from "motion/react";
import data from "../data/data.json";

export default function HoverRow() {

  const pageData = usePageData();

  const question = data.questions[pageData.currentPage - 2].content;
  const items = data.questions[pageData.currentPage - 2].answers;
  const gap = data.questions[pageData.currentPage - 2].gap;
  const itemHeight = data.questions[pageData.currentPage - 2].itemHeight;
  const itemWidth = data.questions[pageData.currentPage - 2].itemWidth;
  const styles = data.questions[pageData.currentPage - 2].styles;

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
        width: "100%",
        height: 400,
        ...styles
      }}>
        {items.map((i, ix) => (<HoverTransition key={ix} before={i.before} after={i.after} ix={ix} />))}
      </section>
    </>
  );
}
