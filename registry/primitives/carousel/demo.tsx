"use client";
import { States } from "@/app/preview/states";
import Carousel from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Manual",
          <Carousel
            key="Manual"
            label="Habitats"
            slides={[
              {
                label: "Grassland",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="65"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q40 0 140 58T250 41" />
                      <path d="M0 63Q40 5 140 58T250 46" />
                      <path d="M0 66Q40 10 140 58T250 51" />
                      <path d="M0 69Q40 15 140 58T250 56" />
                      <path d="M0 72Q40 20 140 58T250 61" />
                    </svg>
                    <strong>Grassland</strong>
                  </div>
                ),
              },
              {
                label: "Wetland",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="123"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q78 0 140 58T250 41" />
                      <path d="M0 63Q78 5 140 58T250 46" />
                      <path d="M0 66Q78 10 140 58T250 51" />
                      <path d="M0 69Q78 15 140 58T250 56" />
                      <path d="M0 72Q78 20 140 58T250 61" />
                    </svg>
                    <strong>Wetland</strong>
                  </div>
                ),
              },
              {
                label: "Woodland",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="181"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q116 0 140 58T250 41" />
                      <path d="M0 63Q116 5 140 58T250 46" />
                      <path d="M0 66Q116 10 140 58T250 51" />
                      <path d="M0 69Q116 15 140 58T250 56" />
                      <path d="M0 72Q116 20 140 58T250 61" />
                    </svg>
                    <strong>Woodland</strong>
                  </div>
                ),
              },
            ]}
          />,
        ],
        [
          "Automatic rotation",
          <Carousel
            key="Automatic rotation"
            label="Notebook"
            slides={[
              {
                label: "Barn owl",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="65"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q40 0 140 58T250 41" />
                      <path d="M0 63Q40 5 140 58T250 46" />
                      <path d="M0 66Q40 10 140 58T250 51" />
                      <path d="M0 69Q40 15 140 58T250 56" />
                      <path d="M0 72Q40 20 140 58T250 61" />
                    </svg>
                    <strong>Barn owl</strong>
                  </div>
                ),
              },
              {
                label: "Blue heron",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="123"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q78 0 140 58T250 41" />
                      <path d="M0 63Q78 5 140 58T250 46" />
                      <path d="M0 66Q78 10 140 58T250 51" />
                      <path d="M0 69Q78 15 140 58T250 56" />
                      <path d="M0 72Q78 20 140 58T250 61" />
                    </svg>
                    <strong>Blue heron</strong>
                  </div>
                ),
              },
              {
                label: "Sand martin",
                content: (
                  <div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 80"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle
                        cx="181"
                        cy="38"
                        r="21"
                        stroke="none"
                        fill="var(--tx-accent)"
                      />
                      <path d="M0 60Q116 0 140 58T250 41" />
                      <path d="M0 63Q116 5 140 58T250 46" />
                      <path d="M0 66Q116 10 140 58T250 51" />
                      <path d="M0 69Q116 15 140 58T250 56" />
                      <path d="M0 72Q116 20 140 58T250 61" />
                    </svg>
                    <strong>Sand martin</strong>
                  </div>
                ),
              },
            ]}
            autoplay
          />,
        ],
      ]}
    />
  );
}
