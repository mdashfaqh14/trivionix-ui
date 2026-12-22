"use client";
import { States } from "@/app/preview/states";
import Select from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Selected", <Select key="Selected" />],
        ["No routes", <Select key="No routes" options={[]} />],
      ]}
    />
  );
}
