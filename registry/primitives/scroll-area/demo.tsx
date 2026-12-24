"use client";
import { States } from "@/app/preview/states";
import ScrollArea from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Vertical",
          <ScrollArea
            key="Vertical"
            label="Waypoints"
            orientation="vertical"
            content={
              <ol>
                <li>Willow bridge</li>
                <li>Upper pond</li>
                <li>Slate path</li>
                <li>Oak clearing</li>
                <li>North ridge</li>
                <li>Cliff steps</li>
                <li>Stone arch</li>
                <li>Lower pond</li>
              </ol>
            }
          />,
        ],
        [
          "Horizontal",
          <ScrollArea
            key="Horizontal"
            label="Hours"
            orientation="horizontal"
            content={
              <ol>
                <li>05:40</li>
                <li>06:20</li>
                <li>07:00</li>
                <li>07:40</li>
                <li>08:20</li>
                <li>09:00</li>
                <li>09:40</li>
                <li>10:20</li>
              </ol>
            }
          />,
        ],
      ]}
    />
  );
}
