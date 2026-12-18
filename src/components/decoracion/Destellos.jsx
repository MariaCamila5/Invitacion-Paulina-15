import './Destellos.css';

// Posiciones fijas para que la composición sea equilibrada y no aleatoria
const DESTELLOS = [
  { x: 12, y: 14, t: 10, d: 0 },
  { x: 86, y: 10, t: 8, d: 1.4 },
  { x: 78, y: 32, t: 6, d: 2.6 },
  { x: 8, y: 48, t: 7, d: 3.3 },
  { x: 92, y: 58, t: 9, d: 0.8 },
  { x: 18, y: 80, t: 8, d: 2.1 },
  { x: 84, y: 86, t: 6, d: 3.8 },
  { x: 50, y: 6, t: 6, d: 4.4 },
];

/** Destellos dorados sutiles que titilan lentamente. */
export default function Destellos({ className = '' }) {
  return (
    <div className={`destellos ${className}`} aria-hidden="true">
      {DESTELLOS.map((s, i) => (
        <svg
          key={i}
          className="destellos__punto"
          viewBox="-10 -10 20 20"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.t * 2, height: s.t * 2, animationDelay: `${s.d}s` }}
          focusable="false"
        >
          <path d="M0 -9 C 1 -1.5, 1.5 -1, 9 0 C 1.5 1, 1 1.5, 0 9 C -1 1.5, -1.5 1, -9 0 C -1.5 -1, -1 -1.5, 0 -9 Z" fill={i % 2 ? "url(#rosa-empolvado)" : "url(#oro)"} />
        </svg>
      ))}
    </div>
  );
}
