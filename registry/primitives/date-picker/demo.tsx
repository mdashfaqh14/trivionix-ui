"use client";
import { States } from "@/app/preview/states";
import DatePicker from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Single date", <DatePicker key="Single date" />],
        ["Range", <DatePicker key="Range" range />],
        ["Disabled", <DatePicker key="Disabled" disabled />],
        [
          "Limited",
          <DatePicker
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
