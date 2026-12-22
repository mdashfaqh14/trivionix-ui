"use client";
import { States } from "@/app/preview/states";
import InlineValidation from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "New",
          <InlineValidation
            key="New"
            label="Route name"
            defaultValue=""
            hint="Use at least three characters."
            success="Name accepted."
            validate={(s) => (/^.{3,}$/.test(s) ? null : "Name too short.")}
          />,
        ],
        [
          "Invalid",
          <InlineValidation
            key="Invalid"
            label="Route name"
            defaultValue="N"
            hint="Use at least three characters."
            success="Name accepted."
            validate={(s) => (/^.{3,}$/.test(s) ? null : "Name too short.")}
            showInitially
          />,
        ],
        [
          "Valid",
          <InlineValidation
            key="Valid"
            label="Sector code"
            defaultValue="B2"
            hint="One capital letter, then a digit."
            success="Code accepted."
            validate={(s) =>
              /^[A-Z][0-9]$/.test(s) ? null : "Enter a letter and digit."
            }
            showInitially
          />,
        ],
        [
          "Disabled",
          <InlineValidation
            key="Disabled"
            label="Route name"
            defaultValue="Jetty"
            hint="Use at least three characters."
            success="Name accepted."
            validate={(s) => (/^.{3,}$/.test(s) ? null : "Name too short.")}
            disabled
          />,
        ],
        [
          "Read only",
          <InlineValidation
            key="Read only"
            label="Sector code"
            defaultValue="A7"
            hint="One capital letter, then a digit."
            success="Code accepted."
            validate={(s) =>
              /^[A-Z][0-9]$/.test(s) ? null : "Enter a letter and digit."
            }
            readOnly
            showInitially
          />,
        ],
      ]}
    />
  );
}
