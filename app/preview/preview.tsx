import { HtmlFrame } from "./html-frame";
import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import {
  TxTheme,
  themes,
  backgrounds,
  textures,
} from "@/registry/lib/tx-theme-provider";
import { demos } from "./demos";
export type PreviewProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function Preview({
  params,
  searchParams,
  kind,
}: PreviewProps & { kind: "html" | "react" }) {
  const { slug } = await params;
  if (!Object.hasOwn(demos, slug)) notFound();
  const demo = demos[slug];
  const query = await searchParams;
  const theme = themes.find((x) => x === query.theme) ?? themes[0];
  const mode =
    query.mode === "system"
      ? "system"
      : query.mode === "dark"
        ? "dark"
        : "light";
  const background = backgrounds.find((x) => x === query.bg) ?? backgrounds[0];
  const texture = textures.find((x) => x === query.texture) ?? textures[0];
  const count = query.count === "2" ? 2 : 1;
  let content;
  if (kind === "react") {
    const Demo = (await demo.load()).default;
    content = <Demo />;
  } else {
    const html = await readFile("public/html/" + slug + ".html", "utf8");
    const attrs =
      (mode === "system" ? "" : ' data-theme="' + mode + '"') +
      ' data-tx-theme="' +
      theme +
      '" data-tx-bg="' +
      background +
      '" data-tx-texture="' +
      texture +
      '"';
    const srcDoc = html.replace(
      /<html\b([^>]*)>/i,
      (_, rest) => "<html" + attrs + rest + ">",
    );
    content = (
      <HtmlFrame
        title={slug}

        srcDoc={srcDoc}
      />
    );
  }
  return (
    <TxTheme
      as="main"
      theme={theme}
      mode={mode}
      background={background}
      texture={texture}
      className="min-h-screen"
    >
      {Array.from({ length: count }, (_, i) => (
        <div data-instance={i} key={i}>
          {content}
        </div>
      ))}
    </TxTheme>
  );
}
