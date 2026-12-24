"use client";
import { States } from "@/app/preview/states";
import AspectRatio from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Landscape",
          <AspectRatio key="Landscape" ratio={16 / 9}>
            <a href="#moonrise" aria-label="Moonrise">
              <svg
                aria-hidden="true"
                viewBox="0 0 300 300"
                preserveAspectRatio="xMidYMid slice"
              >
                <circle cx="80" cy="114" r="29" fill="var(--tx-accent)" />
                <path
                  d="M0 156 83 90 182 188 243 116 300 174V300H0Z"
                  fill="var(--tx-muted)"
                />
                <path d="M0 235Q128 138 300 198V300H0Z" fill="var(--tx-ink)" />
              </svg>
            </a>
          </AspectRatio>,
        ],
        [
          "Square",
          <AspectRatio key="Square" ratio={1}>
            <a href="#daybreak" aria-label="Daybreak">
              <svg
                aria-hidden="true"
                viewBox="0 0 300 300"
                preserveAspectRatio="xMidYMid slice"
              >
                <circle cx="143" cy="114" r="29" fill="var(--tx-accent)" />
                <path
                  d="M0 156 83 90 182 188 243 116 300 174V300H0Z"
                  fill="var(--tx-muted)"
                />
                <path d="M0 235Q128 138 300 198V300H0Z" fill="var(--tx-ink)" />
              </svg>
            </a>
          </AspectRatio>,
        ],
        [
          "Portrait",
          <AspectRatio key="Portrait" ratio={4 / 5}>
            <a href="#twilight" aria-label="Twilight">
              <svg
                aria-hidden="true"
                viewBox="0 0 300 300"
                preserveAspectRatio="xMidYMid slice"
              >
                <circle cx="206" cy="114" r="29" fill="var(--tx-accent)" />
                <path
                  d="M0 156 83 90 182 188 243 116 300 174V300H0Z"
                  fill="var(--tx-muted)"
                />
                <path d="M0 235Q128 138 300 198V300H0Z" fill="var(--tx-ink)" />
              </svg>
            </a>
          </AspectRatio>,
        ],
      ]}
    />
  );
}
