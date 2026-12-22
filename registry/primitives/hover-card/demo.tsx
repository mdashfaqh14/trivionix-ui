"use client";
import { States } from "@/app/preview/states";
import HoverCard from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Closed", <HoverCard key="Closed" />],
        ["Open", <HoverCard key="Open" defaultOpen />],
      ]}
    />
  );
}
