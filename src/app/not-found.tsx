import type { Metadata } from "next";
import Link from "next/link";

import { buildMetadata } from "@/lib";

export const metadata: Metadata = buildMetadata({
  title: "Not found",
  description: "The page you are looking for does not exist.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-32 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <Link
        href="/"
        className="text-sm text-foreground underline-offset-4 hover:underline"
      >
        Back home
      </Link>
    </div>
  );
}
