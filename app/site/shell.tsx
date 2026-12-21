"use client";
import Link from "next/link";
import {
  Activity,
  Check,
  Copy,
  LayoutGrid,
  Moon,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import type { Studio } from "./use-settings";
import "./site.css";

export function Shell({
  studio,
  children,
  custom = false,
}: {
  studio: Studio;
  children: ReactNode;
  custom?: boolean;
}) {
  const { s, set, mode, hash } = studio;
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.motion = s.motion;
    return () => {
      delete html.dataset.motion;
    };
  }, [s.motion]);
  return (
    <div
      className="site"
      data-theme={mode}
      data-tx-theme="trivionix"
      data-motion={s.motion}
    >
      <header className="top">
        <div className="wrap bar">
          <Link
            className="brand"
            href={"/" + hash}
            aria-label="Trivionix UI home"
          >
            <svg
              viewBox="0 0 40 36"
              width="37"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M1 2h38l-4.6 8H5.6zM8 14h9l7.5 13-4.5 8zm14 0h10l-5 8.5z" />
            </svg>
            Trivionix <span>UI</span>
          </Link>
          <nav aria-label="Main">
            <Link href={"/" + hash} aria-current={!custom ? "page" : undefined}>
              <LayoutGrid /> Components
            </Link>
            <Link
              href={"/customize" + hash}
              aria-current={custom ? "page" : undefined}
            >
              <SlidersHorizontal /> Customize
            </Link>
          </nav>
          <div className="tools">
            <button
              className="motion"
              role="switch"
              aria-checked={s.motion === "on"}
              aria-label="Motion"
              onClick={() =>
                set({ motion: s.motion === "on" ? "off" : "on" }, true)
              }
            >
              <Activity />
              <span>Motion</span>
              <i />
            </button>
            <button
              className="icon"
              aria-label={
                mode === "dark" ? "Use light theme" : "Use dark theme"
              }
              title="Toggle color mode"
              onClick={() =>
                set({ mode: mode === "dark" ? "light" : "dark" }, true)
              }
            >
              {mode === "light" ? <Moon /> : <Sun />}
            </button>
          </div>
        </div>
      </header>
      {children}
      <footer className="wrap foot">
        <span>Trivionix UI</span>
        <Link href="/tokens">Token atlas ↗</Link>
      </footer>
    </div>
  );
}

export function CopyButton({
  label = "Copy",
  get,
  className = "",
}: {
  label?: string;
  get: () => string | Promise<string>;
  className?: string;
}) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 2300);
      return () => clearTimeout(timer);
    }
  }, [status]);
  return (
    <button
      className={"btn " + className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(await get());
          setStatus("Copied");
        } catch {
          setStatus("Copy failed");
        }
      }}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}
