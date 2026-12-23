"use client";
import { States } from "@/app/preview/states";
import Tabs from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Underline",
          <Tabs
            key="Underline"
            variant="underline"
            label="Trip details"
            items={[
              {
                id: "0",
                label: "Route",
                content: "Follow the river.",
                disabled: false,
              },
              {
                id: "1",
                label: "Time",
                content: "Allow two hours.",
                disabled: false,
              },
              {
                id: "2",
                label: "Map",
                content: "Check the crossing.",
                disabled: false,
              },
            ]}
          />,
        ],
        [
          "Pill · disabled middle",
          <Tabs
            key="Pill · disabled middle"
            variant="pill"
            label="Notebook"
            items={[
              {
                id: "0",
                label: "Notes",
                content: "Bring dry bags.",
                disabled: false,
              },
              {
                id: "1",
                label: "Draft",
                content: "Awaiting review.",
                disabled: true,
              },
              {
                id: "2",
                label: "Files",
                content: "Two maps saved.",
                disabled: false,
              },
            ]}
          />,
        ],
        [
          "Segmented",
          <Tabs
            key="Segmented"
            variant="segmented"
            label="Period"
            items={[
              {
                id: "0",
                label: "Day",
                content: "Leave at dawn.",
                disabled: false,
              },
              {
                id: "1",
                label: "Week",
                content: "Three outings.",
                disabled: false,
              },
              {
                id: "2",
                label: "Year",
                content: "Eighteen visits.",
                disabled: false,
              },
            ]}
          />,
        ],
      ]}
    />
  );
}
