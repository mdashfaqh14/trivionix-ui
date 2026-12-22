"use client";
import { States } from "@/app/preview/states";
import Rating from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Stars", <Rating key="Stars" />],
        ["Custom", <Rating key="Custom" glyph="◆" />],
        ["Whole stars", <Rating key="Whole stars" step={1} defaultValue={4} />],
        [
          "Custom whole",
          <Rating key="Custom whole" glyph="◆" step={1} defaultValue={4} />,
        ],
        ["Disabled", <Rating key="Disabled" disabled />],
      ]}
    />
  );
}
