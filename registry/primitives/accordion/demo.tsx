"use client";
import { States } from "@/app/preview/states";
import Accordion, { Collapsible } from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Single · disabled item",
          <Accordion
            key="Single · disabled item"
            mode="single"
            items={[
              {
                id: "0",
                title: "Arrival",
                content: "Meet at the eastern gate.",
                disabled: false,
              },
              {
                id: "1",
                title: "Parking",
                content: "Use the lower lot.",
                disabled: false,
              },
              {
                id: "2",
                title: "Shuttle",
                content: "Reservations open next week.",
                disabled: true,
              },
            ]}
            defaultOpen={["0"]}
          />,
        ],
        [
          "Multiple",
          <Accordion
            key="Multiple"
            mode="multiple"
            items={[
              {
                id: "0",
                title: "Supplies",
                content: "Bring a sketchbook.",
                disabled: false,
              },
              {
                id: "1",
                title: "Clothing",
                content: "Wear a light jacket.",
                disabled: false,
              },
            ]}
          />,
        ],
        [
          "Standalone",
          <Collapsible
            key="Standalone"
            title="Route notes"
            content="Cross the stone bridge."
          />,
        ],
      ]}
    />
  );
}
