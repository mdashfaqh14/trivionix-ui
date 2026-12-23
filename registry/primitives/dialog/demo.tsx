"use client";
import { States } from "@/app/preview/states";
import Dialog from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Form",
          <Dialog
            key="Form"
            trigger="Edit route"
            title="Route details"
            content={
              <label>
                Route name
                <input defaultValue="East ridge" />
              </label>
            }
          />,
        ],
        [
          "Information",
          <Dialog
            key="Information"
            trigger="Read notes"
            title="Conditions"
            content={"Leave the upper trail before dusk."}
          />,
        ],
        [
          "Disabled",
          <Dialog
            key="Disabled"
            trigger="View report"
            title="Survey report"
            disabled
            content={"No report available."}
          />,
        ],
      ]}
    />
  );
}
