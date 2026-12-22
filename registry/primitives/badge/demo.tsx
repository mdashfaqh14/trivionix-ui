"use client";
import { States } from "@/app/preview/states";
import Badge from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Chip · accent",
          <Badge key="Chip · accent" removable tone="accent" />,
        ],
        ["Badge · accent", <Badge key="Badge · accent" tone="accent" />],
        [
          "Chip · neutral",
          <Badge key="Chip · neutral" removable tone="neutral" />,
        ],
        ["Badge · neutral", <Badge key="Badge · neutral" tone="neutral" />],
        ["Disabled", <Badge key="Disabled" removable disabled />],
      ]}
    />
  );
}
