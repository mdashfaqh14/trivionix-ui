"use client";
import { States } from "@/app/preview/states";
import Sidebar from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Standard · sheet",
          <Sidebar
            key="Standard · sheet"
            items={[
              {
                label: "Trails",
                href: "#trails",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Reports",
                href: "#reports",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Saved",
                href: "#saved",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Map tools"
            variant="standard"
            mode="sheet"
            defaultCollapsed={false}
            content="Overview"
          />,
        ],
        [
          "Standard · rail",
          <Sidebar
            key="Standard · rail"
            items={[
              {
                label: "Trails",
                href: "#trails",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Reports",
                href: "#reports",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Saved",
                href: "#saved",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Map tools"
            variant="standard"
            mode="rail"
            defaultCollapsed={false}
            content="Overview"
          />,
        ],
        [
          "Standard · icons",
          <Sidebar
            key="Standard · icons"
            items={[
              {
                label: "Trails",
                href: "#trails",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Reports",
                href: "#reports",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Saved",
                href: "#saved",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Map tools"
            variant="standard"
            mode="rail"
            defaultCollapsed={true}
            content="Overview"
          />,
        ],
        [
          "Standard · auto",
          <Sidebar
            key="Standard · auto"
            items={[
              {
                label: "Trails",
                href: "#trails",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Reports",
                href: "#reports",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Saved",
                href: "#saved",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Map tools"
            variant="standard"
            mode="auto"
            defaultCollapsed={false}
            content="Overview"
          />,
        ],
        [
          "Inset · sheet",
          <Sidebar
            key="Inset · sheet"
            items={[
              {
                label: "Routes",
                href: "#routes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Notes",
                href: "#notes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Favorites",
                href: "#favorites",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Field kit"
            variant="inset"
            mode="sheet"
            defaultCollapsed={false}
            content="Notebook"
          />,
        ],
        [
          "Inset · rail",
          <Sidebar
            key="Inset · rail"
            items={[
              {
                label: "Routes",
                href: "#routes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Notes",
                href: "#notes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Favorites",
                href: "#favorites",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Field kit"
            variant="inset"
            mode="rail"
            defaultCollapsed={false}
            content="Notebook"
          />,
        ],
        [
          "Inset · icons",
          <Sidebar
            key="Inset · icons"
            items={[
              {
                label: "Routes",
                href: "#routes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Notes",
                href: "#notes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Favorites",
                href: "#favorites",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Field kit"
            variant="inset"
            mode="rail"
            defaultCollapsed={true}
            content="Notebook"
          />,
        ],
        [
          "Inset · auto",
          <Sidebar
            key="Inset · auto"
            items={[
              {
                label: "Routes",
                href: "#routes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M2 16 8 5l4 7 2-4 4 8Z" />
                  </svg>
                ),
                current: true,
              },
              {
                label: "Notes",
                href: "#notes",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 3h14v14H3z M6 7h8M6 11h6" />
                  </svg>
                ),
                current: false,
              },
              {
                label: "Favorites",
                href: "#favorites",
                icon: (
                  <svg
                    aria-hidden="true"
                    width="19"
                    height="19"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M10 16l-6 2V3l6-1 6 1v15Z" />
                  </svg>
                ),
                current: false,
              },
            ]}
            label="Field kit"
            variant="inset"
            mode="auto"
            defaultCollapsed={false}
            content="Notebook"
          />,
        ],
      ]}
    />
  );
}
