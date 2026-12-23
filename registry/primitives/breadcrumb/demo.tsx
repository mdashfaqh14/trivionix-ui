"use client";
import { States } from "@/app/preview/states";
import Breadcrumb from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Long path",
          <Breadcrumb
            key="Long path"
            items={[
              { label: "Fieldwork", href: "#fieldwork" },
              { label: "Routes", href: "#routes" },
              { label: "North coast", href: "#north-coast" },
              { label: "Bay", href: "#bay" },
              { label: "Survey", href: "#survey" },
            ]}
            maxItems={3}
          />,
        ],
        [
          "Short path",
          <Breadcrumb
            key="Short path"
            items={[
              { label: "Books", href: "#books" },
              { label: "Essays", href: "#essays" },
            ]}
            maxItems={3}
          />,
        ],
        [
          "Custom limit",
          <Breadcrumb
            key="Custom limit"
            items={[
              { label: "Library", href: "#library" },
              { label: "Water", href: "#water" },
              { label: "Rivers", href: "#rivers" },
              { label: "Crossings", href: "#crossings" },
            ]}
            maxItems={2}
          />,
        ],
      ]}
    />
  );
}
