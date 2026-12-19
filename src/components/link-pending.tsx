"use client";

import { useLinkStatus } from "next/link";

type Props = {
  variant?: "overlay" | "dot";
};

/**
 * Inline pending indicator for a <Link>. Must be rendered inside the Link's
 * children tree. The overlay variant dims the link content and shows a
 * spinner; the dot variant shows a small pulsing dot after the label.
 */
export function LinkPending({ variant = "overlay" }: Props) {
  const { pending } = useLinkStatus();

  if (variant === "dot") {
    return (
      <span
        aria-hidden
        className={`ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle transition-opacity ${
          pending ? "animate-pulse opacity-100" : "opacity-0"
        }`}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-background/50 transition-opacity duration-150 ${
        pending ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-muted border-t-transparent" />
    </span>
  );
}
