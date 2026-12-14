import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/sign-in")({
  head: () => pageHead("Sign In", "Sign in to Auradeck."),
  component: Page,
});

const field =
  "w-full border-0 border-b border-current/30 bg-transparent px-0 py-3 text-lg outline-hidden focus:border-current";

/** PROTOTYPE PLACEHOLDER: no authentication is connected. Nothing typed here is read, sent or stored. */
function Page() {
  const [tried, setTried] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
  }

  return (
    <section
      className="relative min-h-screen overflow-hidden text-linen grain"
      style={{ background: "radial-gradient(70% 60% at 20% 10%, var(--mulberry), var(--ink) 70%)" }}
    >
      <div className="mx-auto max-w-md px-5 pb-24 pt-40">
        <p className="eyebrow text-butter">Sign in</p>
        <h1 className="mt-6 font-display text-6xl">
          Welcome <span className="italic">back.</span>
        </h1>
        {/* Inputs carry no `name`, so a submit before hydration cannot put them in the URL. */}
        <form onSubmit={onSubmit} className="mt-12 space-y-8">
          <div>
            <label htmlFor="s-email" className="eyebrow opacity-60">Email</label>
            <input id="s-email" type="email" autoComplete="off" className={field} />
          </div>
          <div>
            <label htmlFor="s-password" className="eyebrow opacity-60">Password</label>
            <input id="s-password" type="password" autoComplete="off" className={field} />
          </div>
          <button className="w-full rounded-full bg-linen px-8 py-4 text-sm font-semibold text-ink transition hover:bg-butter">
            Sign in
          </button>
          <p role="status" className="text-sm text-butter">
            {tried && "Sign in isn't available yet. This is a review prototype."}
          </p>
        </form>
        <p className="mt-6 text-sm text-linen/75">
          New to Auradeck?{" "}
          <Link to="/beta-access" className="underline underline-offset-4">Request beta access</Link>
        </p>
      </div>
    </section>
  );
}
