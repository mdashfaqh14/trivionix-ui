"use client";
import { States } from "@/app/preview/states";
import InputGroup from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Leading addon", <InputGroup key="Leading addon" />],
        [
          "Both addons",
          <InputGroup key="Both addons" suffix="↓" shortcut="?" />,
        ],
      ]}
    />
  );
}
