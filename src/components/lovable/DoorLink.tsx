import { Link } from "@tanstack/react-router";
import type { MouseEvent, ReactNode } from "react";
import { usePortal } from "@/components/site/Portal";


/** A home page door: stepping through it plays the portal transition. */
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
  const enter = usePortal();

  const step = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    // Touch screens have no hover: the first tap opens the door, the second tap goes through.
    if (window.matchMedia("(hover: none)").matches && !e.currentTarget.classList.contains("is-open")) {
      e.preventDefault();
      for (const other of document.querySelectorAll(".pathway.is-open")) other.classList.remove("is-open");
      e.currentTarget.classList.add("is-open");
      return;
    }
    const door = e.currentTarget.querySelector(".portal");
    if (!door) return;
    e.preventDefault();
    // The picture inside the door is what grows to fill the screen.
    const img = door.querySelector("img");
    enter({ to, image: img?.currentSrc || img?.src, rect: door.getBoundingClientRect() });
  };

  return (
    <Link to={to} className={className} aria-label={label} onClick={step}>
      {children}
    </Link>
  );
}
