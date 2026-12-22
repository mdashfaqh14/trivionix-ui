"use client";
import { States } from "@/app/preview/states";
import TransferList from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Route", <TransferList key="Route" />],
        ["Empty", <TransferList key="Empty" defaultValue={[]} />],
        ["Disabled", <TransferList key="Disabled" disabled />],
      ]}
    />
  );
}
