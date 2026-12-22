"use client";
import { States } from "@/app/preview/states";
import Table from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Zebra · regular",
          <Table key="Zebra · regular" zebra={true} defaultCompact={false} />,
        ],
        [
          "Zebra · compact",
          <Table key="Zebra · compact" zebra={true} defaultCompact={true} />,
        ],
        [
          "Plain · regular",
          <Table key="Plain · regular" zebra={false} defaultCompact={false} />,
        ],
        [
          "Plain · compact",
          <Table key="Plain · compact" zebra={false} defaultCompact={true} />,
        ],
      ]}
    />
  );
}
