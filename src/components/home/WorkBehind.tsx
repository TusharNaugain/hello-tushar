import { useScrollProgress } from "@/lib/motion";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

const tasks = [
  { t: "18:50", label: "Session notes, written while it's still fresh" },
  { t: "19:05", label: "A reschedule request, three messages deep" },
  { t: "19:20", label: "An invoice that should have gone out Friday" },
  { t: "20:10", label: "A referral you can't place — who do you trust?" },
  { t: "21:30", label: "A case you want to think through with someone" },
  { t: "22:45", label: "The training you keep meaning to book" },
];

export function WorkBehind() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  const active = Math.min(tasks.length - 1, Math.floor(progress * (tasks.length + 0.6)));
  const end = progress > 0.88;
  // The scene gets a little darker after every line, from cream towards wine.
  const dark = Math.min(1, (active + 1) / tasks.length);
  const light = end || dark > 0.6;
  return (
    <section ref={ref} className="relative h-[340vh] bg-linen text-ink" aria-labelledby="wbw">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-start overflow-hidden px-5 pt-24 sm:justify-center sm:px-10 sm:pt-0">
        <div className="absolute inset-0 transition-colors duration-1000" style={{ background: end ? "var(--mulberry)" : `color-mix(in oklab, var(--linen) ${Math.round(100 - dark * 90)}%, var(--mulberry))` }} />
        <img src={images.workBehindTheWork} alt="" aria-hidden loading="lazy" className={cn("absolute inset-0 h-full w-full object-cover object-[center_60%] transition-opacity duration-1000", end ? "opacity-55" : "opacity-20")} />
        <div className={cn("relative mx-auto grid w-full max-w-[1600px] gap-6 transition-colors duration-1000 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center", light && "text-linen")}>
          <div className="transition-colors duration-1000">
            <p className="eyebrow opacity-60">Scene 03 · The work behind the work</p>
            <h2 id="wbw" className="mt-6 font-display text-[clamp(3rem,7.5vw,7.5rem)]">
              The session ends.
              <br />
              <span className="italic">{end ? "Auradeck holds the rest." : "The work continues."}</span>
            </h2>
            <p className="mt-4 max-w-md text-base opacity-75 sm:mt-8 sm:text-lg">
              {end
                ? "One workspace for the administration, one house for the people, one path for the growth — so the evening can belong to you again."
                : "Behind every fifty minutes of presence sits an invisible second shift: administrative, emotional and professional."}
            </p>
          </div>
          <ol className="relative">
            <span aria-hidden className="absolute left-[4.2rem] top-0 h-full w-px bg-current/15" />
            {tasks.map((x, i) => (
              <li key={x.t} className={cn("relative grid grid-cols-[4.2rem_minmax(0,1fr)] items-baseline gap-4 py-2 transition-all sm:gap-6 sm:py-3 duration-700", i <= active ? "opacity-100" : "opacity-15", end && "text-linen opacity-30 line-through decoration-butter")}>
                <span className="text-sm tabular-nums">{x.t}</span>
                <span className={cn("font-display text-xl leading-tight transition-transform duration-700 sm:text-3xl", i === active && !end && "translate-x-2")}>{x.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
