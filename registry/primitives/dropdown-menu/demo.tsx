"use client";
import { States } from "@/app/preview/states";
import DropdownMenu from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Actions",
          <DropdownMenu
            key="Actions"
            label="Route actions"
            items={[
              { id: "rename", label: "Rename" },
              {
                id: "export",
                label: "Export",
                children: [
                  { id: "report", label: "Report" },
                  { id: "sheet", label: "Spreadsheet" },
                ],
              },
              { id: "pin", label: "Pin route", type: "checkbox" },
              {
                id: "small",
                label: "Compact",
                type: "radio",
                group: "size",
                checked: true,
              },
              { id: "roomy", label: "Roomy", type: "radio", group: "size" },
              { id: "delete", label: "Delete", disabled: true },
            ]}
          />,
        ],
        [
          "Open",
          <div key="open" style={{ paddingBottom: 161, width: "100%" }}>
            <DropdownMenu
              key="Open"
              label="View options"
              items={[
                {
                  id: "map",
                  label: "Map labels",
                  type: "checkbox",
                  checked: true,
                },
                {
                  id: "sort",
                  label: "Order by",
                  children: [
                    {
                      id: "name",
                      label: "Name",
                      type: "radio",
                      group: "order",
                      checked: true,
                    },
                    {
                      id: "time",
                      label: "Time",
                      type: "radio",
                      group: "order",
                    },
                  ],
                },
                { id: "reset", label: "Reset" },
              ]}
              defaultOpen
            />
          </div>,
        ],
        [
          "Disabled",
          <DropdownMenu
            key="Disabled"
            label="Edit notes"
            items={[
              { id: "rename", label: "Rename" },
              {
                id: "export",
                label: "Export",
                children: [
                  { id: "report", label: "Report" },
                  { id: "sheet", label: "Spreadsheet" },
                ],
              },
              { id: "pin", label: "Pin route", type: "checkbox" },
              {
                id: "small",
                label: "Compact",
                type: "radio",
                group: "size",
                checked: true,
              },
              { id: "roomy", label: "Roomy", type: "radio", group: "size" },
              { id: "delete", label: "Delete", disabled: true },
            ]}
            disabled
          />,
        ],
      ]}
    />
  );
}
