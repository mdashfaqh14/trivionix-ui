"use client";
import { States } from "@/app/preview/states";
import ButtonGroup from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Split", <ButtonGroup key="Split" />],
        ["Joined", <ButtonGroup key="Joined" split={false} />],
      ]}
    />
  );
}
