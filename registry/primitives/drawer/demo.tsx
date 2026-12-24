"use client";
import { States } from "@/app/preview/states";
import Drawer from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Left",
          <Drawer
            key="Left"
            trigger="Show layers"
            title="Layers"
            content="Trails and waypoints"
            side="left"
            snapPoints={[0.5, 0.7, 0.95]}
            gripLabel="Drag to resize"
          />,
        ],
        [
          "Right",
          <Drawer
            key="Right"
            trigger="Show legend"
            title="Legend"
            content="Contours every 20 m"
            side="right"
            snapPoints={[0.5, 0.7, 0.95]}
            gripLabel="Drag to resize"
          />,
        ],
        [
          "Top",
          <Drawer
            key="Top"
            trigger="Show search"
            title="Search"
            content="Search saved routes"
            side="top"
            snapPoints={[0.5, 0.7, 0.95]}
            gripLabel="Drag to resize"
          />,
        ],
        [
          "Bottom",
          <Drawer
            key="Bottom"
            trigger="Show notes"
            title="Notes"
            content="Bring spare batteries"
            side="bottom"
            snapPoints={[0.4, 0.6, 0.85]}
            gripLabel="Drag to resize"
          />,
        ],
        [
          "Disabled",
          <Drawer
            key="Disabled"
            trigger="Show history"
            title="History"
            content="Earlier revisions"
            side="right"
            snapPoints={[0.5, 0.7, 0.95]}
            gripLabel="Drag to resize"
            disabled
          />,
        ],
      ]}
    />
  );
}
