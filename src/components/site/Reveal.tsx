import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/motion";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <Tag ref={ref} className={cn("reveal", inView && "is-in", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Headline whose lines slide up out of a mask. */
export function MaskedLines({ lines, className, as: Tag = "h2" }: { lines: string[]; className?: string; as?: ElementType }) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.3);
  return (
    <Tag ref={ref} className={cn(inView && "is-in", className)}>
      {lines.map((l, i) => (
        <span key={l} className="line-mask">
          <span style={{ transitionDelay: `${i * 120}ms` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
