"use client";
import { States } from "@/app/preview/states";
import IconButton from "./component";
export default function Demo() {
  return (
    <States
      compact
      examples={[
        ["Available", <IconButton key="Available" />],
        ["Bookmarked", <IconButton key="Bookmarked" defaultPressed />],
      ]}
    />
  );
}
