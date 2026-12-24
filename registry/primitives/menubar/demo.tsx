"use client";
import { States } from "@/app/preview/states";
import Menubar from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Commands",
          <Menubar
            key="Commands"
            label="Editor"
            groups={[
              {
                label: "File",
                items: [
                  { id: "new", label: "New route" },
                  {
                    id: "export",
                    label: "Export",
                    children: [
                      { id: "map", label: "Map" },
                      { id: "text", label: "Text" },
                    ],
                  },
                ],
              },
              {
                label: "Edit",
                items: [
                  { id: "cut", label: "Cut" },
                  { id: "paste", label: "Paste", disabled: true },
                ],
              },
              {
                label: "View",
                items: [
                  { id: "grid", label: "Grid", type: "checkbox" },
                  { id: "legend", label: "Legend" },
                ],
              },
            ]}
          />,
        ],
        [
          "Disabled group",
          <Menubar
            key="Disabled group"
            label="Notebook"
            groups={[
              {
                label: "Route",
                items: [
                  { id: "pin", label: "Pin" },
                  { id: "save", label: "Save" },
                ],
              },
              {
                label: "Share",
                disabled: true,
                items: [{ id: "link", label: "Copy link" }],
              },
            ]}
          />,
        ],
      ]}
    />
  );
}
