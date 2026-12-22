"use client";
import { States } from "@/app/preview/states";
import CodeBlock from "./component";
export default function Demo() {
  return (
    <States
      examples={[
        ["TypeScript", <CodeBlock key="TypeScript" initialFile={0} />],
        ["JavaScript", <CodeBlock key="JavaScript" initialFile={1} />],
        ["CSS", <CodeBlock key="CSS" initialFile={2} />],
        ["HTML", <CodeBlock key="HTML" initialFile={3} />],
      ]}
    />
  );
}
