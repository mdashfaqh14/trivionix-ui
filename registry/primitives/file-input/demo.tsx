"use client";
import { States } from "@/app/preview/states";
import FileInput from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Choose file", <FileInput key="Choose file" />],
        ["Reading", <FileInput key="Reading" progress={60} />],
        [
          "Invalid",
          <FileInput
            key="Invalid"
            initialError="File exceeds 5000000 bytes."
          />,
        ],
        ["Disabled", <FileInput key="Disabled" disabled />],
      ]}
    />
  );
}
