"use client";
import { States } from "@/app/preview/states";
import RadioGroup from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Card", <RadioGroup key="Card" />],
        ["Plain", <RadioGroup key="Plain" variant="plain" />],
        ["Disabled", <RadioGroup key="Disabled" disabled />],
      ]}
    />
  );
}
