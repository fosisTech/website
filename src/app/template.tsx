import { ViewTransition } from "react";
import { SiteFooter } from "@/components/SiteFooter";

/** Remounts on every route change, so the page and footer enter and leave together. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>
        {children}
        <SiteFooter />
      </div>
    </ViewTransition>
  );
}
