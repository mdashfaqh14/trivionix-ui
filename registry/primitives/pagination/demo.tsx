"use client";
import { States } from "@/app/preview/states";
import Pagination from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "First",
          <Pagination
            key="First"
            label="Survey pages"
            pageCount={12}
            defaultPage={1}
            disabled={false}
          />,
        ],
        [
          "Middle",
          <Pagination
            key="Middle"
            label="Index pages"
            pageCount={24}
            defaultPage={13}
            disabled={false}
          />,
        ],
        [
          "Last",
          <Pagination
            key="Last"
            label="Index pages"
            pageCount={4}
            defaultPage={4}
            disabled={false}
          />,
        ],
        [
          "Disabled",
          <Pagination
            key="Disabled"
            label="Index pages"
            pageCount={8}
            defaultPage={3}
            disabled={true}
          />,
        ],
      ]}
    />
  );
}
