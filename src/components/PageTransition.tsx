"use client";

import { ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Clip-reveal page transition. Keying on the path makes every navigation an exit/enter
 * pair: the old page lifts and dims, the new one opens from a small box (see globals.css).
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <ViewTransition key={path} enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
