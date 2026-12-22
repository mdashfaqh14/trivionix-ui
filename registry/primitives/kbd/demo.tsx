"use client";
import { States } from "@/app/preview/states";
import Kbd from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Practice", <Kbd key="Practice" practice />],
        ["Chord", <Kbd key="Chord" />],
        ["Single key", <Kbd key="Single key" keys={["Esc"]} />],
      ]}
    />
  );
}
