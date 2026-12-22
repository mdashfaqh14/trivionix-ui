"use client";
import { States } from "@/app/preview/states";
import Tooltip from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Above", <Tooltip key="Above" />],
        ["Below", <Tooltip key="Below" side="bottom" />],
      ]}
    />
  );
}
