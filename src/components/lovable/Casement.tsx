import { useInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A pair of casement shutters over a door's view. They stay shut until the door is
 * hovered or focused. Touch screens have no hover, so there they open in view.
 * Decorative only; styles are in lovable.css.
 */
export function Casement() {
  const { ref, inView } = useInView<HTMLDivElement>(0.6);

  return (
    <div ref={ref} aria-hidden="true" className={cn("casement", inView && "in-view")}>
      <span className="casement-light" />
      <span className="casement-curtain casement-curtain-left" />
      <span className="casement-curtain casement-curtain-right" />
      <span className="casement-sash casement-sash-left">
        <span className="casement-handle" />
      </span>
      <span className="casement-sash casement-sash-right">
        <span className="casement-handle" />
      </span>
      <span className="casement-frame" />
    </div>
  );
}
