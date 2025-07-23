import HoverTransition from "./HoverTransition";
import { usePageData } from "../PageContext.js";
import data from "../data/data.json";

export default function HoverRow({ gap, itemHeight, itemWidth }) {

  const pageData = usePageData();

  const items = data.questions[pageData.currentPage - 2].answers;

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
