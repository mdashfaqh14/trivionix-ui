"use client";
import { States } from "@/app/preview/states";
import SpeedDial from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Top",
          <SpeedDial
            key="Top"
            placement="top"
            label="Create"
            actions={[
              { id: "sketch", label: "Sketch" },
              { id: "photo", label: "Photo" },
              { id: "note", label: "Note" },
            ]}
          />,
        ],
        [
          "Top · disabled",
          <SpeedDial
            key="Top · disabled"
            placement="top"
            label="Create"
            actions={[
              { id: "sketch", label: "Sketch" },
              { id: "photo", label: "Photo" },
              { id: "note", label: "Note" },
            ]}
            disabled
          />,
        ],
        [
          "Bottom",
          <SpeedDial
            key="Bottom"
            placement="bottom"
            label="Share"
            actions={[
              { id: "email", label: "Email" },
              { id: "print", label: "Print", disabled: true },
            ]}
          />,
        ],
        [
          "Bottom · disabled",
          <SpeedDial
            key="Bottom · disabled"
            placement="bottom"
            label="Share"
            actions={[
              { id: "email", label: "Email" },
              { id: "print", label: "Print", disabled: true },
            ]}
            disabled
          />,
        ],
      ]}
    />
  );
}
