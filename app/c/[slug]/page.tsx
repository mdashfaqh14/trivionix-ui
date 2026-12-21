import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import { demos } from "../../preview/demos";
import props from "../../site/props.json";
import Detail from "../../site/detail";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!Object.hasOwn(demos, slug)) notFound();
  const { dir, load } = demos[slug];
  const Demo = (await load()).default;
  const { title, summary, whyItWorks, safeToEdit } = JSON.parse(
    await readFile(dir + "/meta.json", "utf8"),
  );
  return (
    <Detail
      slug={slug}
      title={title}
      summary={summary}
      why={whyItWorks}
      safe={safeToEdit}
      fields={props[slug as keyof typeof props]}
    >
      <Demo />
    </Detail>
  );
}
