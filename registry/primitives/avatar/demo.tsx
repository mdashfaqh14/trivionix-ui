"use client";
import { States } from "@/app/preview/states";
import Avatar from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Crew · md",
          <Avatar
            key="Crew · md"
            members={[
              { name: "Aster Vale" },
              { name: "Mira Fern" },
              { name: "Teo Pine" },
              { name: "Sol Reed" },
            ]}
            size="md"
          />,
        ],
        ["Single · md", <Avatar key="Single · md" size="md" />],
        [
          "Crew · sm",
          <Avatar
            key="Crew · sm"
            members={[
              { name: "Aster Vale" },
              { name: "Mira Fern" },
              { name: "Teo Pine" },
              { name: "Sol Reed" },
            ]}
            size="sm"
          />,
        ],
        ["Single · sm", <Avatar key="Single · sm" size="sm" />],
      ]}
    />
  );
}
