export function Mark({ className = "h-8 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 646 366" className={className} aria-hidden="true">
      <polygon points="0,366 131,366 295,105 230,0" fill="#1a6b54" />
      <polygon points="351,104 417,1 646,366 515,366" fill="#1a6b54" />
      <polygon points="187,365 323,146 459,366" fill="#d4b36a" />
    </svg>
  );
}
