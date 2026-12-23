"use client";
import { States } from "@/app/preview/states";
import HoverCard from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Closed", <HoverCard key="Closed" />],
        [
          "Open",
          <div key="Open" style={{ paddingBottom: 176 }}>
            <HoverCard defaultOpen />
          </div>,
        ],
      ]}
    />
  );
}
