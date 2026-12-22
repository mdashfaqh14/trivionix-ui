"use client";
import { States } from "@/app/preview/states";
import { useState } from "react";
import Button from "./component";
export default function Demo() {
  const [loading, set] = useState(false);
  function send() {
    set(true);
    setTimeout(() => set(false), 900);
  }
  return (
    <States
      compact
      examples={[
        [
          "Accent · md",
          <Button
            key="Accent · md"
            variant="accent"
            size="md"
            loading={loading}
            onClick={send}
          />,
        ],
        [
          "Accent · sm",
          <Button key="Accent · sm" variant="accent" size="sm" />,
        ],
        [
          "Accent · lg",
          <Button key="Accent · lg" variant="accent" size="lg" />,
        ],
        [
          "Outline · md",
          <Button key="Outline · md" variant="outline" size="md" />,
        ],
        [
          "Outline · sm",
          <Button key="Outline · sm" variant="outline" size="sm" />,
        ],
        [
          "Outline · lg",
          <Button key="Outline · lg" variant="outline" size="lg" />,
        ],
        ["Ghost · md", <Button key="Ghost · md" variant="ghost" size="md" />],
        ["Ghost · sm", <Button key="Ghost · sm" variant="ghost" size="sm" />],
        ["Ghost · lg", <Button key="Ghost · lg" variant="ghost" size="lg" />],
        ["Soft · md", <Button key="Soft · md" variant="soft" size="md" />],
        ["Soft · sm", <Button key="Soft · sm" variant="soft" size="sm" />],
        ["Soft · lg", <Button key="Soft · lg" variant="soft" size="lg" />],
        ["Link · md", <Button key="Link · md" variant="link" size="md" />],
        ["Link · sm", <Button key="Link · sm" variant="link" size="sm" />],
        ["Link · lg", <Button key="Link · lg" variant="link" size="lg" />],
        ["Disabled", <Button key="Disabled" disabled />],
        ["Loading", <Button key="Loading" loading />],
      ]}
    />
  );
}
