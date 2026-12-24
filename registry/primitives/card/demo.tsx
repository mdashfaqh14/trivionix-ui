"use client";
import { States } from "@/app/preview/states";
import Card from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Static",
          <Card
            key="Static"
            header="Route study"
            body="Compare the ridge and valley trails."
            footer="Two routes · 8 km"
            media={
              <svg
                aria-hidden="true"
                viewBox="0 0 300 86"
                width="100%"
                fill="none"
                stroke="currentColor"
              >
                <circle
                  cx="225"
                  cy="30"
                  r="13"
                  fill="var(--tx-accent)"
                  stroke="none"
                />
                <path d="M-5 80 Q60 16 123 60 T305 42" />
                <path d="M-5 76 Q60 19 123 56 T305 46" />
                <path d="M-5 72 Q60 22 123 52 T305 50" />
                <path d="M-5 68 Q60 25 123 48 T305 54" />
                <path d="M-5 64 Q60 28 123 44 T305 58" />
                <path d="M-5 60 Q60 31 123 40 T305 62" />
                <path d="M-5 56 Q60 34 123 36 T305 66" />
                <path d="M-5 52 Q60 37 123 32 T305 70" />
              </svg>
            }
          />,
        ],
        [
          "Interactive",
          <Card
            key="Interactive"
            header="Island survey"
            body="Track coastal nesting sites."
            footer="Open field notes"
            media={
              <svg
                aria-hidden="true"
                viewBox="0 0 300 86"
                width="100%"
                fill="none"
                stroke="currentColor"
              >
                <circle
                  cx="65"
                  cy="30"
                  r="13"
                  fill="var(--tx-accent)"
                  stroke="none"
                />
                <path d="M-5 80 Q60 16 123 60 T305 42" />
                <path d="M-5 76 Q60 19 123 56 T305 46" />
                <path d="M-5 72 Q60 22 123 52 T305 50" />
                <path d="M-5 68 Q60 25 123 48 T305 54" />
                <path d="M-5 64 Q60 28 123 44 T305 58" />
                <path d="M-5 60 Q60 31 123 40 T305 62" />
                <path d="M-5 56 Q60 34 123 36 T305 66" />
                <path d="M-5 52 Q60 37 123 32 T305 70" />
              </svg>
            }
            href="#island"
            linkLabel="Open field notes"
          />,
        ],
      ]}
    />
  );
}
