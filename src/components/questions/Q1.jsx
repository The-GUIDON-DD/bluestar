import HoverRow from "../HoverRow";
import HoverTransition from "../HoverTransition";

export default function Q1() {
  const items = [
    {
      before: "src/assets/sun choice.svg",
      after: "src/assets/Property 1=Variant2.svg"
    },
    {
      before: "src/assets/moon choice.svg",
      after: "src/assets/Property 1=Variant2-1.svg"
    },
    {
      before: "src/assets/star choice.svg",
      after: "src/assets/Property 1=Variant2-2.svg"
    },
  ]

  return (
    <HoverRow items={items} gap={0} itemHeight={420} itemWidth={350} />
  );
}
