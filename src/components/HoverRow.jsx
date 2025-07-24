import HoverTransition from "./HoverTransition";
import { usePageData } from "../PageContext.js";
import data from "../data/data.json";

export default function HoverRow() {

  const pageData = usePageData();

  const items = data.questions[pageData.currentPage - 2].answers;
  const gap = data.questions[pageData.currentPage - 2].gap;
  const itemHeight = data.questions[pageData.currentPage - 2].itemHeight;
  const itemWidth = data.questions[pageData.currentPage - 2].itemWidth;

  console.log(itemHeight, itemWidth);

  return (
    <section style={{
      display: "grid",
      gridTemplateColumns: `repeat(${items.length}, ${itemWidth}px)`,
      gap: gap,
      height: itemHeight
    }}>
      {items.map((i, ix) => (<HoverTransition key={ix} before={i.before} after={i.after} ix={ix} />))}
    </section>
  );
}
