"use client";
import { States } from "@/app/preview/states";
import SelectNative from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Daily", <SelectNative key="Daily" />],
        ["Monthly", <SelectNative key="Monthly" defaultValue="Monthly" />],
      ]}
    />
  );
}
