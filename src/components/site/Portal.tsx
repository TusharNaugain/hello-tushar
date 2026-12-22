import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";

type Target = { to: string; image?: string | undefined; rect: DOMRect };
const Ctx = createContext<(t: Target) => void>(() => {});

const GROW_MS = 750;
const FADE_MS = 450;
const EASE = "cubic-bezier(0.65, 0, 0.25, 1)";

/**
 * "Step through the door": the picture inside the door grows to fill the screen, then the page changes
 * underneath it and the picture fades away. Only clip-path and opacity animate (no noise texture or
 * filters), and the next page is preloaded while the picture grows, so nothing stalls.
 */
export function PortalProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const router = useRouter();
  const [t, setT] = useState<Target | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const enter = useCallback(
    (target: Target) => {
      if (busy.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void navigate({ to: target.to });
        return;
      }
      busy.current = true;
      // Start loading the next page now, so it is ready when the picture has filled the screen.
      const ready = router.preloadRoute({ to: target.to }).catch(() => undefined);
      setT(target);

      // Wait one frame for the layer to mount, then animate it.
      requestAnimationFrame(() => {
        const el = layer.current;
        if (!el) return;
        const r = target.rect;
        const from = `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px round ${r.width / 2}px ${r.width / 2}px 0 0)`;
        const grow = el.animate([{ clipPath: from }, { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0 0)" }], {
          duration: GROW_MS,
          easing: EASE,
          fill: "forwards",
        });
        void Promise.all([grow.finished, ready]).then(async () => {
          await navigate({ to: target.to, viewTransition: false });
          window.scrollTo(0, 0);
          // Let the new page paint once before uncovering it.
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              const fade = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: "ease", fill: "forwards" });
              void fade.finished.then(() => {
                setT(null);
                busy.current = false;
              });
            }),
          );
        });
      });
    },
    [navigate, router],
  );

  return (
    <Ctx.Provider value={enter}>
      {children}
      {t && (
        <div
          ref={layer}
          aria-hidden
          className="portal-layer"
          style={{
            clipPath: `inset(${t.rect.top}px ${window.innerWidth - t.rect.right}px ${window.innerHeight - t.rect.bottom}px ${t.rect.left}px round ${t.rect.width / 2}px ${t.rect.width / 2}px 0 0)`,
          }}
        >
          {t.image && <img src={t.image} alt="" decoding="sync" />}
        </div>
      )}
    </Ctx.Provider>
  );
}

export const usePortal = () => useContext(Ctx);
