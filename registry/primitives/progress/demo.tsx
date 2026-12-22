"use client";
import { States } from "@/app/preview/states";
import Progress from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Linear 60%", <Sample key="Linear 60%" variant="linear" value={60} />],
        [
          "Circular 60%",
          <Sample key="Circular 60%" variant="circular" value={60} />,
        ],
        ["Steps 60%", <Sample key="Steps 60%" variant="steps" value={60} />],
        ["Linear 0%", <Sample key="Linear 0%" variant="linear" value={0} />],
        [
          "Circular 0%",
          <Sample key="Circular 0%" variant="circular" value={0} />,
        ],
        ["Steps 0%", <Sample key="Steps 0%" variant="steps" value={0} />],
        [
          "Linear 100%",
          <Sample key="Linear 100%" variant="linear" value={100} />,
        ],
        [
          "Circular 100%",
          <Sample key="Circular 100%" variant="circular" value={100} />,
        ],
        ["Steps 100%", <Sample key="Steps 100%" variant="steps" value={100} />],
      ]}
    />
  );
}
import { useState } from "react";
import type { ProgressProps } from "./component";
function Sample({ value = 60, variant }: ProgressProps) {
  const [v, set] = useState(value);
  return (
    <>
      <Progress value={v} variant={variant} />
      <button
        data-advance=""
        type="button"
        onClick={() => set(v >= 100 ? 0 : Math.min(100, v + 20))}
      >
        Advance export
      </button>
    </>
  );
}
