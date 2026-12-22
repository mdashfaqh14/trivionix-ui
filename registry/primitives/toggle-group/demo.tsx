"use client";
import { States } from "@/app/preview/states";
import ToggleGroup from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Daily", <ToggleGroup key="Daily" />],
        ["Weekly", <ToggleGroup key="Weekly" defaultIndex={1} />],
        ["Disabled", <ToggleGroup key="Disabled" disabled defaultIndex={2} />],
      ]}
    />
  );
}
