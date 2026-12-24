"use client";
import { States } from "@/app/preview/states";
import Popover from "./component";
export default function Demo() {
  return (
    <States
      compact
      examples={[
        [
          "Bottom · start",
          <Popover
            key="Bottom · start"
            placement="bottom"
            align="start"
            trigger="Trip notes"
            content="Pack ropes for the crossing."
          />,
        ],
        [
          "Bottom · center",
          <Popover
            key="Bottom · center"
            placement="bottom"
            align="center"
            trigger="Trip notes"
            content="Pack ropes for the crossing."
          />,
        ],
        [
          "Bottom · end",
          <Popover
            key="Bottom · end"
            placement="bottom"
            align="end"
            trigger="Trip notes"
            content="Pack ropes for the crossing."
          />,
        ],
        [
          "Top · start",
          <Popover
            key="Top · start"
            placement="top"
            align="start"
            trigger="Departure"
            content="Meet at the gate at 7 am."
          />,
        ],
        [
          "Top · center",
          <Popover
            key="Top · center"
            placement="top"
            align="center"
            trigger="Departure"
            content="Meet at the gate at 7 am."
          />,
        ],
        [
          "Top · end",
          <Popover
            key="Top · end"
            placement="top"
            align="end"
            trigger="Departure"
            content="Meet at the gate at 7 am."
          />,
        ],
        [
          "Start · start",
          <Popover
            key="Start · start"
            placement="start"
            align="start"
            trigger="Parking"
            content="Use the east entrance."
          />,
        ],
        [
          "Start · center",
          <Popover
            key="Start · center"
            placement="start"
            align="center"
            trigger="Parking"
            content="Use the east entrance."
          />,
        ],
        [
          "Start · end",
          <Popover
            key="Start · end"
            placement="start"
            align="end"
            trigger="Parking"
            content="Use the east entrance."
          />,
        ],
        [
          "End · start",
          <Popover
            key="End · start"
            placement="end"
            align="start"
            trigger="Return"
            content="Follow the white markers."
          />,
        ],
        [
          "End · center",
          <Popover
            key="End · center"
            placement="end"
            align="center"
            trigger="Return"
            content="Follow the white markers."
          />,
        ],
        [
          "End · end",
          <Popover
            key="End · end"
            placement="end"
            align="end"
            trigger="Return"
            content="Follow the white markers."
          />,
        ],
        [
          "Disabled",
          <Popover
            key="Disabled"
            disabled
            trigger="Supplies"
            content="Awaiting inventory."
          />,
        ],
      ]}
    />
  );
}
