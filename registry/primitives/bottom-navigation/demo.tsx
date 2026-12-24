"use client";
import { States } from "@/app/preview/states";
import BottomNavigation from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        [
          "Labeled",
          <BottomNavigation
            key="Labeled"
            variant="labeled"
            items={[
              {
                id: "0",
                label: "Home",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 11 12 3 21 11V21H3ZM9 21V14H15V21" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "1",
                label: "Saved",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M6 3H18V21L12 16 6 21Z" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "2",
                label: "Inbox",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 5H21V19H3ZM3 6 12 13 21 6" />
                  </svg>
                ),
                disabled: false,
              },
            ]}
          />,
        ],
        [
          "Labeled · disabled",
          <BottomNavigation
            key="Labeled · disabled"
            variant="labeled"
            items={[
              {
                id: "0",
                label: "Home",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 11 12 3 21 11V21H3ZM9 21V14H15V21" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "1",
                label: "Saved",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M6 3H18V21L12 16 6 21Z" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "2",
                label: "Inbox",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 5H21V19H3ZM3 6 12 13 21 6" />
                  </svg>
                ),
                disabled: true,
              },
            ]}
          />,
        ],
        [
          "Compact",
          <BottomNavigation
            key="Compact"
            variant="compact"
            items={[
              {
                id: "0",
                label: "Base",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 11 12 3 21 11V21H3ZM9 21V14H15V21" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "1",
                label: "Pins",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M6 3H18V21L12 16 6 21Z" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "2",
                label: "Mail",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 5H21V19H3ZM3 6 12 13 21 6" />
                  </svg>
                ),
                disabled: false,
              },
            ]}
          />,
        ],
        [
          "Compact · disabled",
          <BottomNavigation
            key="Compact · disabled"
            variant="compact"
            items={[
              {
                id: "0",
                label: "Base",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 11 12 3 21 11V21H3ZM9 21V14H15V21" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "1",
                label: "Pins",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M6 3H18V21L12 16 6 21Z" />
                  </svg>
                ),
                disabled: false,
              },
              {
                id: "2",
                label: "Mail",
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 5H21V19H3ZM3 6 12 13 21 6" />
                  </svg>
                ),
                disabled: true,
              },
            ]}
          />,
        ],
      ]}
    />
  );
}
