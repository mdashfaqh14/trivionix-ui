"use client";
import { States } from "@/app/preview/states";
import TreeView from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Collapsed", <TreeView key="Collapsed" />],
        ["Expanded", <TreeView key="Expanded" expanded />],
      ]}
    />
  );
}
