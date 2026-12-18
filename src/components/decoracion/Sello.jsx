/** Contorno irregular de lacre, calculado una sola vez. */
const CONTORNO_LACRE = (() => {
  const puntos = [];
  const total = 72;
  for (let i = 0; i <= total; i += 1) {
    const a = (i / total) * Math.PI * 2;
    const r = 46 + 2.2 * Math.sin(a * 7 + 0.6) + 1.3 * Math.sin(a * 13 + 1.9) + 0.8 * Math.sin(a * 3);
    puntos.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${puntos.join(' L')} Z`;
})();

/** Sello de lacre dorado con el monograma de la quinceañera. */
export default function Sello({ inicial = 'P', className = '' }) {
  return (
    <svg className={`sello ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d={CONTORNO_LACRE} fill="url(#oro-sello)" />
      <path d={CONTORNO_LACRE} fill="none" stroke="#7E6036" strokeWidth="0.6" opacity="0.6" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#7E6036" strokeWidth="1.4" opacity="0.55" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#F4E6C4" strokeWidth="0.6" opacity="0.7" transform="translate(-0.6 -0.6)" />
      <circle cx="50" cy="50" r="29" fill="none" stroke="#7E6036" strokeWidth="0.5" strokeDasharray="1.2 2.4" opacity="0.6" />
      {/* Ramitas */}
      <g fill="none" stroke="#7E6036" strokeWidth="0.9" strokeLinecap="round" opacity="0.6">
        <path d="M30 66 C 36 74, 44 77, 50 77 C 56 77, 64 74, 70 66" />
        <path d="M36 71.5 l -2.5 -4 M42 75 l -1.8 -4.4 M58 75 l 1.8 -4.4 M64 71.5 l 2.5 -4" />
      </g>
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontFamily="'Great Vibes', cursive"
        fontSize="38"
        fill="#6E5230"
        opacity="0.85"
      >
        {inicial}
      </text>
      <text x="49.4" y="59.4" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="38" fill="#F6E9C9" opacity="0.45">
        {inicial}
      </text>
      <ellipse cx="36" cy="30" rx="12" ry="6" fill="#FFF6DE" opacity="0.28" transform="rotate(-30 36 30)" />
    </svg>
  );
}
