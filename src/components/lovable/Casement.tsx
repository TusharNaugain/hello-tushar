
/**
 * A pair of casement shutters over a door's view. They stay shut until the door is
 * hovered or focused, and swing open about 12 degrees with light spilling out. On touch screens the first tap
 * opens the door and the second tap goes through (see DoorLink).
 * Decorative only; styles are in lovable.css.
 */
export function Casement() {
  return (
    <div aria-hidden="true" className="casement">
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
