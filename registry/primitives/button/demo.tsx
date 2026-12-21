"use client";
import { useState } from "react";
import Button from "./component";
export default function Demo() {
  const [loading, set] = useState(false);
  function send() {
    set(true);
    setTimeout(() => set(false), 900);
  }
  return (
    <div className="grid grid-cols-1 place-items-center px-4 py-12">
      <Button onClick={send} loading={loading} />
    </div>
  );
}
