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
    const door = e.currentTarget.querySelector(".portal");
    const image = door?.querySelector("img");
    if (!door || !image) return;
    e.preventDefault();
    enter({
      to,
      image: image.currentSrc || image.src,
      tone: "var(--landscape)",
      rect: door.getBoundingClientRect(),
    });
  };

  return (
    <Link to={to} className={className} aria-label={label} onClick={step}>
      {children}
    </Link>
  );
}
