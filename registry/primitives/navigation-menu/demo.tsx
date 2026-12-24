"use client";
import { States } from "@/app/preview/states";
import NavigationMenu from "./component";
export default function Demo() {
  return (
    <>
      <style>{`@media (max-width: 680px){.tx-states>section[data-example="0"]:has(.tx-navigation-menu){min-height:260px;align-content:start}}`}</style>
      <States
        examples={[
          [
            "Trip planner",
            <NavigationMenu
              key="Trip planner"
              label="Trail guide"
              sections={[
                {
                  label: "Explore",
                  groups: [
                    {
                      title: "On foot",
                      links: [
                        { label: "Ridge walks", href: "#ridge" },
                        { label: "Creek paths", href: "#creek" },
                      ],
                    },
                    {
                      title: "By water",
                      links: [
                        { label: "Kayak routes", href: "#kayak" },
                        { label: "Ferry stops", href: "#ferry" },
                      ],
                    },
                  ],
                },
                {
                  label: "Prepare",
                  groups: [
                    {
                      title: "Before departure",
                      links: [
                        { label: "Packing list", href: "#pack" },
                        { label: "Maps", href: "#maps" },
                      ],
                    },
                  ],
                },
              ]}
            />,
          ],
          [
            "Disabled section",
            <NavigationMenu
              key="Disabled section"
              label="Library"
              sections={[
                {
                  label: "Read",
                  groups: [
                    {
                      title: "Field manuals",
                      links: [{ label: "Botany", href: "#plants" }],
                    },
                  ],
                },
                { label: "Borrow", groups: [], disabled: true },
              ]}
            />,
          ],
        ]}
      />
    </>
  );
}
