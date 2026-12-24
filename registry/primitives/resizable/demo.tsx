"use client";
import { States } from "@/app/preview/states";
import Resizable from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Horizontal · saved",
          <Resizable
            key="Horizontal · saved"
            orientation="horizontal"
            first="Files"
            second="Document"
            label="Files size"
            storageKey="tx-demo-files"
          />,
        ],
        [
          "Vertical",
          <Resizable
            key="Vertical"
            orientation="vertical"
            first="Notes"
            second="Transcript"
            label="Notes size"
            storageKey=""
          />,
        ],
      ]}
    />
  );
}
