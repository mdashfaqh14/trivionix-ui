"use client";
import { States } from "@/app/preview/states";
import Input from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Path slots", <Input key="Path slots" />],
        ["Empty", <Input key="Empty" defaultValue="" />],
        ["No slots", <Input key="No slots" prefix={null} suffix={null} />],
      ]}
    />
  );
}
