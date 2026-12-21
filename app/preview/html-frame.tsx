"use client";
import { useEffect, useRef } from "react";
export function HtmlFrame({
  title,
  srcDoc,
}: {
  title: string;
  srcDoc: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const frame = ref.current!;
    let observer: ResizeObserver | undefined;
    function attach() {
      observer?.disconnect();
      const body = frame.contentDocument?.body;
      if (!body) return;
      function resize() {
        const root = frame.contentDocument?.documentElement;
        if (!root) return;
        // Collapse before measuring so a formerly tall viewport can shrink.
        frame.style.height = "0px";
        frame.style.height = root.scrollHeight + "px";
      }
      observer = new ResizeObserver(resize);
      observer.observe(body);
      resize();
    }
    frame.addEventListener("load", attach);
    attach();
    return () => {
      frame.removeEventListener("load", attach);
      observer?.disconnect();
    };
  }, [srcDoc]);
  return (
    <iframe
      ref={ref}
      title={title}
      srcDoc={srcDoc}
      className="block w-full border-0"
    />
  );
}
