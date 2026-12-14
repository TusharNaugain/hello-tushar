export function LogoMark({ className }: { className?: string }) {
  return <img src="/images/logo-mark.png" alt="" aria-hidden className={`object-contain ${className ?? ""}`} />;
}
