/**
 * The picture behind "The Session" (Website Revision Brief, section 4A): the golden-hour room from the hero photo,
 * with an arched window over the ocean, a sheer curtain and one empty chair. As the visitor scrolls, the sky and sea
 * in the window are re-lit through coral, purple and dusk to night; the sun sinks behind the horizon, stars and a moon
 * appear, the room dims and a lamp comes on. The room itself never moves. Everything is driven by CSS variables that
 * Session.tsx sets while scrolling; with none set it shows the golden-hour still used for reduced motion.
 */
const motes: Array<[number, number, number, number]> = [
  [66, 52, 3, 0], [72, 60, 2, 1.4], [78, 48, 3, 2.6], [84, 58, 2, 3.4], [90, 50, 3, 0.8], [70, 70, 2, 2.1],
  [80, 72, 2, 4.1], [88, 66, 3, 1.1], [75, 40, 2, 3], [93, 62, 2, 2.4],
];
const stars: Array<[number, number, number]> = [
  [70, 10, 2.2], [74, 17, 1.6], [80, 8, 2], [86, 14, 1.6], [92, 9, 2.2], [96, 20, 1.6], [66, 24, 1.6],
  [78, 28, 1.4], [89, 31, 1.8], [94, 38, 1.4], [72, 36, 1.4], [84, 22, 1.4],
];

export function SessionPhoto() {
  return (
    <div className="sx" aria-hidden="true">
      <div className="sx-box">
        <img
          className="sx-photo"
          src="/images/lovable/hero-plum-1410.webp"
          srcSet="/images/lovable/hero-plum-800.webp 800w, /images/lovable/hero-plum-1410.webp 1410w, /images/lovable/hero-plum.webp 2820w"
          sizes="(max-width: 800px) 140vw, 62vw"
          width={2820}
          height={2230}
          alt=""
          fetchPriority="high"
        />
        {/* The window: five lighting moods that cross-fade (opacity only, so scrolling stays smooth). */}
        <div className="sx-tint sx-tint-0" style={{ opacity: "var(--k0)" as unknown as number }} />
        <div className="sx-tint sx-tint-1" style={{ opacity: "var(--k1)" as unknown as number }} />
        <div className="sx-tint sx-tint-2" style={{ opacity: "var(--k2)" as unknown as number }} />
        <div className="sx-tint sx-tint-3" style={{ opacity: "var(--k3)" as unknown as number }} />
        <div className="sx-tint sx-tint-4" style={{ opacity: "var(--k4)" as unknown as number }} />
        <div className="sx-window-dark" style={{ opacity: "var(--wdark)" as unknown as number }} />
        <div className="sx-sky">
          <div className="sx-sun" style={{ transform: "translateY(var(--sun-y))" }} />
          <div className="sx-stars" style={{ opacity: "var(--stars)" as unknown as number }}>
            {stars.map(([x, y, r]) => (
              <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, width: r, height: r }} />
            ))}
          </div>
          <div className="sx-moon" style={{ opacity: "var(--moon)" as unknown as number }} />
        </div>
        <div className="sx-curtain" />
        <div className="sx-motes" style={{ opacity: "var(--beam)" as unknown as number }}>
          {motes.map(([x, y, s, d]) => (
            <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${d}s` }} />
          ))}
        </div>
      </div>
      {/* Evening dims the whole room; then the lamp comes on. */}
      <div className="sx-dim" style={{ opacity: "var(--dim)" as unknown as number }} />
      <div className="sx-lamp" style={{ opacity: "var(--lamp)" as unknown as number }} />
    </div>
  );
}
