"use client";
import { States } from "@/app/preview/states";
import DataTable from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["Paged records", <DataTable key="Paged records" />],
        ["Empty", <DataTable key="Empty" rows={[]} />],
      ]}
    />
  );
}
