"use client";
import { States } from "@/app/preview/states";
import Stepper from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Horizontal · current",
          <Stepper
            key="Horizontal · current"
            orientation="horizontal"
            steps={[{ label: "Route" }, { label: "Crew" }, { label: "Review" }]}
            defaultStep={1}
          />,
        ],
        [
          "Horizontal · error and disabled",
          <Stepper
            key="Horizontal · error and disabled"
            orientation="horizontal"
            steps={[
              { label: "Route" },
              { label: "Crew", error: "Name missing" },
              { label: "Review", disabled: true },
            ]}
            defaultStep={1}
          />,
        ],
        [
          "Vertical · current",
          <Stepper
            key="Vertical · current"
            orientation="vertical"
            steps={[
              { label: "Outline" },
              { label: "Photos" },
              { label: "Publish" },
            ]}
            defaultStep={1}
          />,
        ],
        [
          "Vertical · error and disabled",
          <Stepper
            key="Vertical · error and disabled"
            orientation="vertical"
            steps={[
              { label: "Outline" },
              { label: "Photos", error: "File missing" },
              { label: "Publish", disabled: true },
            ]}
            defaultStep={1}
          />,
        ],
      ]}
    />
  );
}
