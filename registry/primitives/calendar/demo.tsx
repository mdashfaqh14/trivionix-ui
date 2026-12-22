"use client";
import { States } from "@/app/preview/states";
import Calendar from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Single date", <Calendar key="Single date" />],
        [
          "Range",
          <Calendar
            key="Range"
            range
            defaultValue={["2027-06-08", "2027-06-12"]}
          />,
        ],
        ["Disabled", <Calendar key="Disabled" disabled />],
        [
          "Limited",
          <Calendar
            key="Limited"
            min="2027-06-12"
            max="2027-06-19"
            weekStartsOn={1}
            isDateDisabled={(iso) => iso === "2027-06-13"}
          />,
        ],
      ]}
    />
  );
}
