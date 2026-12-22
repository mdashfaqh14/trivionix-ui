"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Shell, CopyButton } from "./shell";
import { Editor, Live, source } from "./editor";
import { slimHtml } from "./slim-html";
import { useSettings } from "./use-settings";

type Props = {
  slug: string;
  title: string;
  summary: string;
  why: string[];
  safe: { edit: string[]; leaveAlone: string[] };
  fields: {
    name: string;
    description: string;
    type: string;
    required: boolean;
    defaultValue: string | null;
  }[];
  children: ReactNode;
};
const tabs = ["Preview", "React", "HTML", "Prompt"];
const subscribe = () => () => {};
export default function Detail({
  slug,
  title,
  summary,
  why,
  safe,
  fields,
  children,
}: Props) {
  const studio = useSettings();
  const [tab, select] = useState("Preview");
  const [cache, save] = useState<Record<string, string>>({});
  const drawer = useRef<HTMLDialogElement>(null);
  const origin = useSyncExternalStore(
    subscribe,
    () => location.origin,
    () => "",
  );
  const command = "npx shadcn@latest add " + origin + "/r/" + slug + ".json";
  const snippet = (raw: string) =>
    tab === "HTML" ? slimHtml(raw, studio.s) : raw;
  function open(name: string) {
    select(name);
    if (name !== "Preview" && !cache[name])
      source(slug, name)
        .then((text) => save((c) => ({ ...c, [name]: text })))
        .catch(() =>
          save((c) => ({ ...c, [name]: "Could not load this file." })),
        );
  }
  return (
    <Shell studio={studio}>
      <main className="wrap detail">
        <Link className="crumb" href={"/" + studio.hash}>
          ← All components
        </Link>
        <h1 className="page-title">
          {title}
          <span>.</span>
        </h1>
        <p className="lead">{summary}</p>
        <div className="row">
          <div className="tabs" role="tablist" aria-label="Component view">
            {tabs.map((name, i) => (
              <button
                key={name}
                role="tab"
                aria-selected={name === tab}
                tabIndex={name === tab ? 0 : -1}
                onKeyDown={(e) => {
                  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                    const next = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
                    e.currentTarget
                      .parentElement!.querySelectorAll("button")
                      [next].focus();
                    open(tabs[next]);
                  }
                }}
                onClick={() => open(name)}
              >
                {name}
              </button>
            ))}
          </div>
          {tab === "Preview" ? (
            <button
              className="btn primary"
              onClick={() => drawer.current?.showModal()}
            >
              <SlidersHorizontal />
              Customize
            </button>
          ) : (
            <CopyButton
              key={tab}
              label={"Copy " + tab}
              get={async () => snippet(await source(slug, tab))}
            />
          )}
        </div>
        <div role="tabpanel">
          {tab === "Preview" ? (
            <Live studio={studio}>{children}</Live>
          ) : (
            <>
              {tab === "HTML" && (
                <a className="btn" download href={"/html/" + slug + ".html"}>
                  Download full theme system
                </a>
              )}
              <pre>{cache[tab] ? snippet(cache[tab]) : "Loading…"}</pre>
            </>
          )}
        </div>
        <div className="command">
          <code>{command}</code>
          <CopyButton label="Copy command" get={() => command} />
        </div>
        <div className="notes">
          {[
            ["Why it works", why],
            ["Safe to edit", safe.edit],
            ["Keep intact", safe.leaveAlone],
          ].map(([name, list]) => (
            <section key={String(name)}>
              <h2>{name}</h2>
              <ul>
                {(list as string[]).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <h2>Props</h2>
        <div className="prop-list">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((p) => (
                <tr key={p.name}>
                  <td>
                    {p.name}
                    {p.required && " *"}
                  </td>
                  <td>{p.type}</td>
                  <td>
                    {(p.defaultValue?.length ?? 0) > 80
                      ? "See React"
                      : (p.defaultValue ?? "—")}
                  </td>
                  <td>{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dialog aria-label="Customize theme" ref={drawer}>
          <button
            className="icon"
            aria-label="Close customizer"
            onClick={() => drawer.current?.close()}
          >
            <X />
          </button>
          <Editor studio={studio} slug={slug} />
        </dialog>
      </main>
    </Shell>
  );
}
