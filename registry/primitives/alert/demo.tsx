"use client";
import { States } from "@/app/preview/states";
import Alert from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Note",
          <Alert
            key="Note"
            tone="Note"
            message="Draft stored locally. Connect to sync."
          />,
        ],
        [
          "Success",
          <Alert
            key="Success"
            tone="Success"
            message="Route synced. Your team can view it."
          />,
        ],
        [
          "Warning",
          <Alert
            key="Warning"
            tone="Warning"
            message="Low storage. Remove old exports."
          />,
        ],
        [
          "Error",
          <Alert
            key="Error"
            tone="Error"
            message="Sync failed. Check your connection."
          />,
        ],
      ]}
    />
  );
}
