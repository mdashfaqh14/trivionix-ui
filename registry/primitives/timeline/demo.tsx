"use client";
import { States } from "@/app/preview/states";
import Timeline from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["vertical", <Timeline key="vertical" layout="vertical" />],
        ["alternating", <Timeline key="alternating" layout="alternating" />],
      ]}
    />
  );
}
