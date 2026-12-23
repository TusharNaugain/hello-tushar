/** "The session ends. The work continues." The evening's second shift, as a still list (no scroll animation). */
const TASKS = [
  { t: "18:50", label: "Session notes, written while it’s still fresh" },
  { t: "19:05", label: "A reschedule request, three messages deep" },
  { t: "19:20", label: "An invoice that should have gone out Friday" },
  { t: "20:10", label: "A referral you can’t place. Who do you trust?" },
  { t: "21:30", label: "A case you want to think through with someone" },
  { t: "22:45", label: "The training you keep meaning to book" },
];

export function WorkBehind() {
  return (
    <section className="work-behind" aria-labelledby="work-behind-title">
      <div className="page-width work-behind-grid">
        <div className="work-behind-copy">
          <p className="eyebrow">The work behind the work</p>
          <h2 id="work-behind-title">
            The session ends.
            <br />
            <em>The work continues.</em>
          </h2>
          <p className="work-behind-lede">
            Behind every fifty minutes of presence sits an invisible second shift: administrative, emotional and
            professional.
          </p>
        </div>
        <ol className="work-behind-list">
          {TASKS.map((x) => (
            <li key={x.t}>
              <span className="work-behind-time">{x.t}</span>
              <span className="work-behind-label">{x.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
