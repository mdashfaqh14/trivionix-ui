"use client";
import { useState } from "react";
import { States } from "@/app/preview/states";
import DataTable, { type Column } from "./component";
const sites = [
    { site: "Saddle", visits: 16, km: 2 },
    { site: "Bay", visits: 8, km: 5 },
    { site: "Ledge", visits: 12, km: 1.12 },
    { site: "Pine", visits: 24, km: 1.2 },
  ],
  books = [
    { code: "A1", title: "The Tide Atlas", year: 2016 },
    { code: "B2", title: "Cold Rivers", year: 2023 },
  ];
const columns: Column<(typeof sites)[number]>[] = [
  { id: "site", header: "Site", accessor: (r) => r.site, sortable: true },
  {
    id: "visits",
    header: "Visits",
    accessor: (r) => r.visits,
    sortable: true,
    align: "right",
    hideable: true,
  },
  {
    id: "km",
    header: "Km",
    accessor: (r) => r.km,
    sortable: true,
    align: "right",
    hideable: true,
  },
];
const library: Column<(typeof books)[number]>[] = [
  { id: "title", header: "Book", accessor: (r) => r.title },
  {
    id: "year",
    header: "Published",
    accessor: (r) => <time>{r.year}</time>,
    sortValue: (r) => r.year,
    sortable: true,
    align: "right",
  },
];
export default function Demo() {
  const [selected, set] = useState<string[]>([]);
  return (
    <States
      examples={[
        [
          "Controlled",
          <DataTable
            key="sites"
            caption="Field visits"
            columns={columns}
            rows={sites}
            getRowId={(r) => r.site}
            selectable
            selected={selected}
            onSelectionChange={set}
            pageSize={2}
            filterPlaceholder="Filter sites"
            filter={(r, q) => r.site.toLowerCase().includes(q.toLowerCase())}
            emptyState="No sites"
          />,
        ],
        [
          "Uncontrolled",
          <DataTable
            key="books"
            caption="Reading list"
            columns={library}
            rows={books}
            getRowId={(r) => r.code}
            selectable
            defaultSelected={["B2"]}
            filterPlaceholder="Search books"
            emptyState="No books"
          />,
        ],
        [
          "Empty",
          <DataTable
            key="empty"
            caption="Reading list"
            columns={library}
            rows={[]}
            getRowId={(r) => r.code}
            filterPlaceholder="Search books"
            emptyState="No books"
          />,
        ],
      ]}
    />
  );
}
