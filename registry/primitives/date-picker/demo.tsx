"use client";
import { States } from "@/app/preview/states";
import DatePicker from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Single date", <DatePicker key="Single date" />],
        ["Range", <DatePicker key="Range" range />],
        ["Disabled", <DatePicker key="Disabled" disabled />],
      ]}
    />
  );
}
