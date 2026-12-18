import './Petalos.css';

// Posición, tamaño, duración, retraso y color de cada pétalo (composición fija)
const PETALOS = [
  { x: 8, t: 12, d: 15, r: 0, c: 'rojo' },
  { x: 22, t: 9, d: 19, r: 6, c: 'rosa' },
  { x: 38, t: 11, d: 17, r: 11, c: 'rosa' },
  { x: 55, t: 8, d: 21, r: 3, c: 'rojo' },
  { x: 68, t: 12, d: 16, r: 9, c: 'rosa' },
  { x: 82, t: 10, d: 20, r: 14, c: 'rojo' },
  { x: 93, t: 9, d: 18, r: 5, c: 'rosa' },
];

/** Pétalos rojos y rosados que caen lentamente en el fondo. */
export default function Petalos({ className = '' }) {
  return (
    <div className={`petalos ${className}`} aria-hidden="true">
      {PETALOS.map((p, i) => (
        <span
          key={i}
          className={`petalos__item petalos__item--${p.c}`}
          style={{
            left: `${p.x}%`,
            width: p.t,
            height: p.t * 1.25,
            animationDuration: `${p.d}s`,
            animationDelay: `-${p.r}s`,
          }}
        />
      ))}
    </div>
  );
}
