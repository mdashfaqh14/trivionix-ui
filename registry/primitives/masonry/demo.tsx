"use client";
import { States } from "@/app/preview/states";
import Masonry from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "2 columns",
          <Masonry
            key="2 columns"
            columns={2}
            items={[
              <a key="0" href="#cliff">
                <svg viewBox="0 0 110 74" aria-hidden="true">
                  <circle cx="32" cy="37" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 74V49L20 18 90 55 110 37V74Z"
                  />
                </svg>
                <span>Cliff</span>
              </a>,
              <a key="1" href="#bay">
                <svg viewBox="0 0 110 115" aria-hidden="true">
                  <circle cx="39" cy="57" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 115V76L28 28 90 86 110 57V115Z"
                  />
                </svg>
                <span>Bay</span>
              </a>,
              <a key="2" href="#falls">
                <svg viewBox="0 0 110 56" aria-hidden="true">
                  <circle cx="46" cy="28" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 56V37L36 14 90 42 110 28V56Z"
                  />
                </svg>
                <span>Falls</span>
              </a>,
              <a key="3" href="#lake">
                <svg viewBox="0 0 110 102" aria-hidden="true">
                  <circle cx="53" cy="51" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 102V68L44 25 90 76 110 51V102Z"
                  />
                </svg>
                <span>Lake</span>
              </a>,
              <a key="4" href="#dunes">
                <svg viewBox="0 0 110 83" aria-hidden="true">
                  <circle cx="60" cy="41" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 83V55L52 20 90 62 110 41V83Z"
                  />
                </svg>
                <span>Dunes</span>
              </a>,
              <a key="5" href="#rocks">
                <svg viewBox="0 0 110 53" aria-hidden="true">
                  <circle cx="67" cy="26" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 53V35L60 13 90 39 110 26V53Z"
                  />
                </svg>
                <span>Rocks</span>
              </a>,
            ]}
          />,
        ],
        [
          "3 columns",
          <Masonry
            key="3 columns"
            columns={3}
            items={[
              <a key="0" href="#pine">
                <svg viewBox="0 0 110 74" aria-hidden="true">
                  <circle cx="32" cy="37" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 74V49L20 18 90 55 110 37V74Z"
                  />
                </svg>
                <span>Pine</span>
              </a>,
              <a key="1" href="#oak">
                <svg viewBox="0 0 110 115" aria-hidden="true">
                  <circle cx="39" cy="57" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 115V76L28 28 90 86 110 57V115Z"
                  />
                </svg>
                <span>Oak</span>
              </a>,
              <a key="2" href="#elm">
                <svg viewBox="0 0 110 56" aria-hidden="true">
                  <circle cx="46" cy="28" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 56V37L36 14 90 42 110 28V56Z"
                  />
                </svg>
                <span>Elm</span>
              </a>,
              <a key="3" href="#ash">
                <svg viewBox="0 0 110 102" aria-hidden="true">
                  <circle cx="53" cy="51" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 102V68L44 25 90 76 110 51V102Z"
                  />
                </svg>
                <span>Ash</span>
              </a>,
              <a key="4" href="#alder">
                <svg viewBox="0 0 110 83" aria-hidden="true">
                  <circle cx="60" cy="41" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 83V55L52 20 90 62 110 41V83Z"
                  />
                </svg>
                <span>Alder</span>
              </a>,
              <a key="5" href="#fir">
                <svg viewBox="0 0 110 53" aria-hidden="true">
                  <circle cx="67" cy="26" r="18" fill="var(--tx-accent)" />
                  <path
                    fill="var(--tx-muted)"
                    d="M0 53V35L60 13 90 39 110 26V53Z"
                  />
                </svg>
                <span>Fir</span>
              </a>,
            ]}
          />,
        ],
      ]}
    />
  );
}
