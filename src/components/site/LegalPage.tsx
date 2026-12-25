// Plain reading layout for the legal pages (Privacy Policy, Terms and Conditions).
import type { ReactNode } from "react";
import type { LegalBlock, LegalDoc, Seg } from "@/content/legal-data";

// Turn email addresses and the Google permissions address into links; everything else stays text.
const LINK_RE = /([A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|myaccount\.google\.com\/permissions)/g;

function linkify(text: string, keyBase: string): ReactNode[] {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes("@") ? `mailto:${part}` : `https://${part}`;
    return (
      <a key={`${keyBase}-${i}`} href={href} {...(part.includes("@") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
        {part}
      </a>
    );
  });
}

function Segs({ segs, id }: { segs: Seg[]; id: string }) {
  return (
    <>
      {segs.map(([text, bold], i) =>
        bold ? <strong key={i}>{linkify(text, `${id}-${i}`)}</strong> : <span key={i}>{linkify(text, `${id}-${i}`)}</span>,
      )}
    </>
  );
}

function Block({ b, id }: { b: LegalBlock; id: string }) {
  if (b.k === "h") return <h3><Segs segs={b.segs} id={id} /></h3>;
  if (b.k === "p") return <p><Segs segs={b.segs} id={id} /></p>;
  if (b.k === "ul")
    return (
      <ul>
        {b.items.map((it, i) => (
          <li key={i}><Segs segs={it} id={`${id}-${i}`} /></li>
        ))}
      </ul>
    );
  const [head, ...rows] = b.rows;
  return (
    <div className="legal-table-wrap">
      <table>
        <thead>
          <tr>{head?.map((c, i) => <th key={i}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} data-label={head?.[j]}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className="auradeck-page theme-practice page-beige legal-page">
      <article className="legal-doc">
        <header className="legal-head">
          <p className="eyebrow">{doc.meta.org}</p>
          <h1>{doc.meta.title}</h1>
          <p className="legal-tagline">{doc.meta.tagline}</p>
        </header>
        {doc.sections.map((s, si) => (
          <section key={si} className="legal-section">
            {s.heading ? <h2>{s.heading}</h2> : null}
            {s.blocks.map((b, bi) => (
              <Block key={bi} b={b} id={`s${si}b${bi}`} />
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
