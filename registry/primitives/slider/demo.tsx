"use client";
import { States } from "@/app/preview/states";
import Slider from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Single", <Slider key="Single" />],
        ["Range", <Slider key="Range" range />],
        ["Disabled", <Slider key="Disabled" disabled />],
      ]}
    />
  );
}
