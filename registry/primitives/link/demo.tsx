"use client";
import { States } from "@/app/preview/states";
import Link from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Inline",
          <Link
            key="Inline"
            variant="inline"
            href="#guide"
            label="Read the guide"
            current={false}
          />,
        ],
        [
          "External",
          <Link
            key="External"
            variant="external"
            href="https://example.org/"
            label="Park directory"
            current={false}
          />,
        ],
        [
          "Nav",
          <Link
            key="Nav"
            variant="nav"
            href="#notes"
            label="Trail notes"
            current={false}
          />,
        ],
        [
          "Nav · current",
          <Link
            key="Nav · current"
            variant="nav"
            href="#gear"
            label="Equipment"
            current={true}
          />,
        ],
      ]}
    />
  );
}
