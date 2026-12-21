"use client";
import { States } from "@/app/preview/states";
import TextareaAutosize from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Note", <TextareaAutosize key="Note" />],
        ["Blank", <TextareaAutosize key="Blank" defaultValue="" />],
        ["At limit", <TextareaAutosize key="At limit" limit={37} />],
      ]}
    />
  );
}
