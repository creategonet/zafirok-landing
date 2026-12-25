export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <svg viewBox="0 0 48 48" fill="none" className="size-8 text-sapphire-600" aria-hidden="true">
        <rect x="2.5" y="2.5" width="43" height="43" stroke="currentColor" strokeWidth="4" />
        <path d="M15 17h18L15 31h18" stroke="currentColor" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
      <span className="text-lg leading-none font-extrabold tracking-[0.18em]">ZAFIROK</span>
    </span>
  );
}
