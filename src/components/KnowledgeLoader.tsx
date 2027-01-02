"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Knowledge = dynamic(() => import("./SequoiaKnowledgeInterface"), { ssr: false });

export default function KnowledgeLoader() {
  const path = usePathname();
  const [hasTools, setHasTools] = useState(false);
  useEffect(() => {
    setHasTools(typeof document.modelContext?.registerTool === "function");
  }, [path]);
  // The homepage has no floating launcher. Keep agent actions for supporting browsers.
  return path === "/" && !hasTools ? null : <Knowledge />;
}
