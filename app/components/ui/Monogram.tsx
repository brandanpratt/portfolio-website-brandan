/** "BP" monogram: geometric strokes in a solid square. Inherits size from className. */
export function Monogram({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="2" className="fill-fg" />
      <path
        d="M6 9v14M6 9h4.5a3.25 3.25 0 0 1 0 6.5H6m0 0h5a3.75 3.75 0 0 1 0 7.5H6M19 9v14M19 9h4a3.25 3.25 0 0 1 0 6.5h-4"
        fill="none"
        strokeWidth="2"
        strokeLinecap="square"
        className="stroke-canvas"
      />
    </svg>
  );
}
