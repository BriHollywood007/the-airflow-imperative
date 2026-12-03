export function NoFanDiagram() {
  return (
    <figure className="border border-line bg-white p-4">
      <figcaption className="font-serif text-xl text-navy">Warehouse heating without fans</figcaption>
      <svg viewBox="0 0 640 360" className="mt-4 h-auto w-full" role="img" aria-labelledby="nofan-title nofan-desc">
        <title id="nofan-title">Illustrative warehouse with warmer air near the ceiling</title>
        <desc id="nofan-desc">
          A simple warehouse section. The ceiling zone is labeled 80 degrees Fahrenheit and the occupied zone is labeled 59 degrees Fahrenheit. Both labels are illustrative, not a measurement from a specific building.
        </desc>
        <rect x="40" y="70" width="560" height="220" fill="#f4efe6" stroke="#1e3a5f" strokeWidth="3" />
        <rect x="40" y="70" width="560" height="90" fill="#f3c7a6" opacity="0.85" />
        <text x="320" y="118" textAnchor="middle" fill="#1e3a5f" fontSize="22" fontFamily="Georgia, serif">
          80°F near the ceiling
        </text>
        <text x="320" y="250" textAnchor="middle" fill="#1e3a5f" fontSize="22" fontFamily="Georgia, serif">
          59°F near the floor
        </text>
        <text x="320" y="330" textAnchor="middle" fill="#1e3a5f" fontSize="16">
          Occupied zone
        </text>
      </svg>
      <p className="mt-3 text-sm leading-6 text-ink-soft">
        Illustrative only. The 80°F and 59°F labels show the idea of a vertical gap. They are not a reading from a named building.
      </p>
    </figure>
  );
}
