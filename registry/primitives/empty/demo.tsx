"use client";
import { useState } from "react";
import { States } from "@/app/preview/states";
import Empty from "./component";
function Example({ failed = false }: { failed?: boolean }) {
  const [created, set] = useState(false);
  return (
    <Empty
      title={created ? "First note" : undefined}
      description={created ? "Note created." : undefined}
      action={created ? "Reset demo" : failed ? "Try again" : undefined}
      error={failed && !created ? "Could not create a note. Try again." : ""}
      onAction={() => set(!created)}
    />
  );
}
export default function Demo() {
  return (
    <States
      examples={[
        ["Ready", <Example key="ready" />],
        ["Loading", <Empty key="loading" busy />],
        ["Error", <Example key="error" failed />],
        ["Disabled", <Empty key="disabled" disabled />],
      ]}
    />
  );
}
