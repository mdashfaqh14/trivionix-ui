"use client";
import { States } from "@/app/preview/states";
import Checkbox from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Mixed", <Checkbox key="Mixed" />],
        ["Checked", <Checkbox key="Checked" defaultChecked />],
        ["Unchecked", <Checkbox key="Unchecked" defaultChecked={false} />],
        [
          "Disabled",
          <Checkbox key="Disabled" disabled defaultChecked={false} />,
        ],
      ]}
    />
  );
}
