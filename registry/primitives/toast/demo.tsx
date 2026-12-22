"use client";
import { States } from "@/app/preview/states";
import Toast from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Stack", <Toast key="Stack" />],
        ["Empty", <Toast key="Empty" initial={[]} />],
      ]}
    />
  );
}
