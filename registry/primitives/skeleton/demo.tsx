"use client";
import { States } from "@/app/preview/states";
import Skeleton from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Text pending",
          <Sample key="Text pending" variant="text" loading={true} />,
        ],
        [
          "Profile pending",
          <Sample key="Profile pending" variant="profile" loading={true} />,
        ],
        [
          "Tile pending",
          <Sample key="Tile pending" variant="tile" loading={true} />,
        ],
        [
          "Text ready",
          <Sample key="Text ready" variant="text" loading={false} />,
        ],
        [
          "Profile ready",
          <Sample key="Profile ready" variant="profile" loading={false} />,
        ],
        [
          "Tile ready",
          <Sample key="Tile ready" variant="tile" loading={false} />,
        ],
      ]}
    />
  );
}
import { useState } from "react";
import type { SkeletonProps } from "./component";
function Sample({ loading = true, variant }: SkeletonProps) {
  const [busy, set] = useState(loading);
  return (
    <>
      <Skeleton loading={busy} variant={variant} />
      <button data-preview="" type="button" onClick={() => set(!busy)}>
        {busy ? "Show result" : "Replay loading"}
      </button>
    </>
  );
}
