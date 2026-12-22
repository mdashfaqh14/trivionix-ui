"use client";
import { States } from "@/app/preview/states";
import InputOtp from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Enter code", <InputOtp key="Enter code" />],
        [
          "Invalid",
          <InputOtp
            key="Invalid"
            error="Code expired. Request a new one."
            defaultValue="105392"
          />,
        ],
        [
          "Read only",
          <InputOtp key="Read only" readOnly defaultValue="416837" />,
        ],
        ["Disabled", <InputOtp key="Disabled" disabled />],
      ]}
    />
  );
}
