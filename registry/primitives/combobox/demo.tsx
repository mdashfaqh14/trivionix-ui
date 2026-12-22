"use client";
import { States } from "@/app/preview/states";
import Combobox from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Multiple", <Combobox key="Multiple" />],
        ["Single", <Combobox key="Single" multiple={false} />],
        ["Loading", <Combobox key="Loading" availability="loading" />],
        ["Error", <Combobox key="Error" availability="error" />],
      ]}
    />
  );
}
