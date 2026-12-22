"use client";
import { States } from "@/app/preview/states";
import Switch from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Off", <Switch key="Off" />],
        ["On", <Switch key="On" defaultChecked />],
        ["Disabled", <Switch key="Disabled" disabled />],
      ]}
    />
  );
}
