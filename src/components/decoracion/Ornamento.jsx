import Rosa from './Rosa.jsx';

/** Mitad izquierda de la filigrana; la derecha es su reflejo. */
function MitadFiligrana() {
  return (
    <g fill="none" stroke="url(#oro)" strokeWidth="1" strokeLinecap="round">
      <path d="M6 15 H92" stroke="url(#oro-horizontal)" />
      <path d="M92 15 C 99 15, 101 6.5, 108 6.5 C 113.5 6.5, 114.5 12.6, 110.4 13.6 C 107.4 14.3, 106.4 10.6, 109.4 10.4" />
      <path d="M92 15 C 99 15, 101 23.5, 108 23.5 C 113.5 23.5, 114.5 17.4, 110.4 16.4 C 107.4 15.7, 106.4 19.4, 109.4 19.6" />
      <circle cx="117.5" cy="15" r="1.6" fill="#D9A5A0" stroke="none" />
      <circle cx="84" cy="15" r="1.3" fill="#D9A5A0" stroke="none" />
    </g>
  );
}

/**
 * Divisor ornamental dorado.
 * conRosa: reemplaza el diamante central por una rosa pequeña.
 */
export default function Ornamento({ ancho = 240, conRosa = false, className = '' }) {
  return (
    <div className={`ornamento ${className}`} style={{ position: 'relative', width: ancho, maxWidth: '100%', margin: '0 auto' }} aria-hidden="true">
      <svg viewBox="0 0 260 30" width="100%" style={{ display: 'block' }} focusable="false">
        <MitadFiligrana />
        <g transform="translate(260 0) scale(-1 1)">
          <MitadFiligrana />
        </g>
        {!conRosa && (
          <g>
            <path d="M130 6 L137.5 15 L130 24 L122.5 15 Z" fill="none" stroke="url(#oro)" strokeWidth="1" />
            <path d="M130 10.5 L134 15 L130 19.5 L126 15 Z" fill="url(#rosa-empolvado)" />
          </g>
        )}
      </svg>
      {conRosa && (
        <Rosa
          tamano={Math.round(ancho * 0.1)}
          style={{ position: 'absolute', left: '50%', top: '50%', translate: '-50% -50%' }}
        />
      )}
    </div>
  );
}
