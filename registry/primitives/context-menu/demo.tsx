"use client";
import { States } from "@/app/preview/states";
import ContextMenu from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Document",
          <ContextMenu
            key="Document"
            label="Ridge survey"
            items={[
              { id: "rename", label: "Rename" },
              { id: "copy", label: "Copy link" },
              { id: "archive", label: "Archive" },
            ]}
          />,
        ],
        [
          "Folder",
          <ContextMenu
            key="Folder"
            label="Summer notes"
            items={[
              { id: "pin", label: "Pin to list", type: "checkbox" },
              {
                id: "move",
                label: "Move to",
                children: [
                  { id: "north", label: "North folder" },
                  { id: "south", label: "South folder" },
                ],
              },
            ]}
          />,
        ],
        [
          "Disabled",
          <ContextMenu
            key="Disabled"
            label="Archived files"
            items={[
              { id: "rename", label: "Rename" },
              { id: "copy", label: "Copy link" },
              { id: "archive", label: "Archive" },
            ]}
            disabled
          />,
        ],
      ]}
    />
  );
}
