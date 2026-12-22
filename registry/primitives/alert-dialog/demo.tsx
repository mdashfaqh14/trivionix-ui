"use client";
import { States } from "@/app/preview/states";
import AlertDialog from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Confirmation", <AlertDialog key="Confirmation" />],
        ["Disabled", <AlertDialog key="Disabled" disabled />],
      ]}
    />
  );
}
