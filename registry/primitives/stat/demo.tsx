"use client";
import { States } from "@/app/preview/states";
import Stat from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Increase", <Stat key="Increase" />],
        [
          "Decrease",
          <Stat
            key="Decrease"
            delta={-5}
            sparkline={
              <svg width="96" height="36" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  points="0,3 16,9 32,6 48,22 64,18 80,29 96,31"
                />
              </svg>
            }
          />,
        ],
        ["Flat", <Stat key="Flat" delta={0} sparkline={null} />],
      ]}
    />
  );
}
