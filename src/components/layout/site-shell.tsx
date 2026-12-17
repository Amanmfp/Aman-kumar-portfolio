import * as React from "react";

import { Footer } from "./footer";
import { Header } from "./header";

type SiteShellProps = {
  children: React.ReactNode;
};

/**
 * Shared marketing/portfolio chrome around page content.
 */
export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <Header />
      {/* Offset for fixed navbar height (h-14) */}
      <div aria-hidden className="h-14" />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
    </>
  );
}
