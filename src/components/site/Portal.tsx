import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";

type Target = { to: string; tone: string; rect: DOMRect };
const Ctx = createContext<(t: Target) => void>(() => {});

/** Cinematic "step through the door" transition: the door's frame fills with the destination's colour, then the page changes. */
export function PortalProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [t, setT] = useState<Target | null>(null);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const enter = useCallback(
    (target: Target) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void navigate({ to: target.to });
        return;
      }
      setT(target);
      setOpen(false);
      setLeaving(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
      window.setTimeout(() => {
        void navigate({ to: target.to }).then(() => {
          window.scrollTo(0, 0);
          // Dissolve the colour away so the new page appears without a jump.
          setLeaving(true);
          window.setTimeout(() => setT(null), 700);
        });
      }, 1000);
    },
    [navigate],
  );

  const clip = t
    ? open
      ? "inset(0px 0px 0px 0px round 0px)"
      : `inset(${t.rect.top}px ${window.innerWidth - t.rect.right}px ${window.innerHeight - t.rect.bottom}px ${t.rect.left}px round 999px 999px 0 0)`
    : "";

  return (
    <Ctx.Provider value={enter}>
      {children}
      {t && (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[100] grain"
          style={{
            clipPath: clip,
            transition: "clip-path 1s cubic-bezier(0.7,0,0.2,1), opacity .6s ease",
            opacity: leaving ? 0 : 1,
            background: t.tone,
          }}
        />
      )}
    </Ctx.Provider>
  );
}

export const usePortal = () => useContext(Ctx);
