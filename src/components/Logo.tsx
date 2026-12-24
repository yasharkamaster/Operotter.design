export function BranchIcon({ size = 13 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="none" aria-hidden="true">
      <circle cx="4.2" cy="3.4" r="1.7" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="4.2" cy="12.5" r="1.7" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="11.9" cy="5.2" r="1.7" stroke="currentColor" strokeWidth="1.25" />
      <path d="M4.2 5.1v5.7M5.9 4.5c2.2.7 2.1 2.2 4.2 2.2h.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
