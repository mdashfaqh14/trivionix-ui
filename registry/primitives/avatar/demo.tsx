"use client";
import { States } from "@/app/preview/states";
import Avatar from "./component";
const crew = ["Aster Vale", "Mira Fern", "Teo Pine", "Sol Reed"].map(
  (name) => ({ name }),
);
export default function Demo() {
  return (
    <States
      compact
      examples={[
        [
          "Roster · md",
          <Avatar key="Roster · md" size="md" members={crew} interactive />,
        ],
        ["Stack · md", <Avatar key="Stack · md" size="md" members={crew} />],
        ["Single · md", <Avatar key="Single · md" size="md" status="none" />],
        ["Online · md", <Avatar key="Online · md" size="md" status="online" />],
        ["Away · md", <Avatar key="Away · md" size="md" status="away" />],
        [
          "Offline · md",
          <Avatar key="Offline · md" size="md" status="offline" />,
        ],
        [
          "Roster · sm",
          <Avatar key="Roster · sm" size="sm" members={crew} interactive />,
        ],
        ["Stack · sm", <Avatar key="Stack · sm" size="sm" members={crew} />],
        ["Single · sm", <Avatar key="Single · sm" size="sm" status="none" />],
        ["Online · sm", <Avatar key="Online · sm" size="sm" status="online" />],
        ["Away · sm", <Avatar key="Away · sm" size="sm" status="away" />],
        [
          "Offline · sm",
          <Avatar key="Offline · sm" size="sm" status="offline" />,
        ],
        [
          "Photo fallback",
          <Avatar
            key="Photo fallback"
            members={[{ name: "Aster Vale", src: "data:image/png,broken" }]}
          />,
        ],
      ]}
    />
  );
}
