"use client";
import { useEffect } from "react";
export function Embed() {
  useEffect(() => {
    window.frameElement?.dispatchEvent(new Event("tx-ready"));
  }, []);
  return null;
}
