import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";

type Target = { to: string; image: string; tone: string; rect: DOMRect };
const Ctx = createContext<(t: Target) => void>(() => {});

/** Cinematic "step through the door" transition: the door's image grows from its frame to fill the screen, then the page changes. */
export function PortalProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [t, setT] = useState<Target | null>(null);
  const [open, setOpen] = useState(false);

  const enter = useCallback(
    (target: Target) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void navigate({ to: target.to });
        return;
      }
      setT(target);
      setOpen(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
      window.setTimeout(() => {
        void navigate({ to: target.to }).then(() => {
          window.scrollTo(0, 0);
          window.setTimeout(() => setT(null), 500);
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
            transition: "clip-path 1s cubic-bezier(0.7,0,0.2,1)",
            background: t.tone,
          }}
        >
          <img src={t.image} alt="" className="h-full w-full object-cover" style={{ transform: open ? "scale(1)" : "scale(1.3)", transition: "transform 1.2s cubic-bezier(0.7,0,0.2,1)" }} />
        </div>
      )}
    </Ctx.Provider>
  );
}

export const usePortal = () => useContext(Ctx);
