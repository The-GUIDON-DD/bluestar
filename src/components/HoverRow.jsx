import HoverTransition from "./HoverTransition";
import data from "../data/data.json";

export default function HoverRow({ items, gap, itemHeight, itemWidth }) {

  return (
    <section style={{
      display: "grid",
      gridTemplateColumns: `repeat(${items.length}, ${itemWidth}px)`,
      gap: gap,
      height: itemHeight
    }}>
      {items.map((i, ix) => (<HoverTransition key={ix} before={i.before} after={i.after} />))}
    </section>
  );
}
