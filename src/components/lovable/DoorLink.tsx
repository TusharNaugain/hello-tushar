import { Link } from "@tanstack/react-router";
import type { MouseEvent, ReactNode } from "react";

/**
 * A home page door. The window shutters still open on hover (and on the first tap on touch screens),
 * but clicking goes straight to the page: no full-screen "step through" transition.
 */
export function DoorLink({
  to,
  className,
  children,
  "aria-label": label,
}: {
  to: string;
  className: string;
  children: ReactNode;
  "aria-label": string;
}) {
  const step = (e: MouseEvent<HTMLAnchorElement>) => {
    // Touch screens have no hover: the first tap opens the window, the second tap goes through.
    if (window.matchMedia("(hover: none)").matches && !e.currentTarget.classList.contains("is-open")) {
      e.preventDefault();
      for (const other of document.querySelectorAll(".pathway.is-open")) other.classList.remove("is-open");
      e.currentTarget.classList.add("is-open");
    }
  };

  return (
    <Link to={to} className={className} aria-label={label} onClick={step}>
      {children}
    </Link>
  );
}
