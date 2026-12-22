"use client";
import { States } from "@/app/preview/states";
import List from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Checklist", <List key="Checklist" />],
        ["Read only", <List key="Read only" readOnly />],
      ]}
    />
  );
}
