import HoverTransition from "./HoverTransition";
import { PageContext, PageDispatchContext } from "../PageContext.js";
import data from "../data/data.json";
import { useContext } from "react";

export default function HoverRow({ gap, itemHeight, itemWidth }) {

  const dispatch = useContext(PageDispatchContext);
  const pageData = useContext(PageContext);

  const items = data.questions[pageData.currentPage].answers;

  function selectChoice(i) {
    dispatch({ type: "add score", scores: data.questions[pageData.currentPage].answers[i] });
    dispatch({ type: "next page" });
  }

  return (
    <section style={{
      display: "grid",
      gridTemplateColumns: `repeat(${items.length}, ${itemWidth}px)`,
      gap: gap,
      height: itemHeight
    }}>
      {items.map((i, ix) => (<HoverTransition key={ix} before={i.before} after={i.after} onClick={() => selectChoice(ix)} />))}
    </section>
  );
}
