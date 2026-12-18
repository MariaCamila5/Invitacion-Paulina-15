import './Marco.css';

function Esquina({ posicion }) {
  return (
    <svg className={`marco__esquina marco__esquina--${posicion}`} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g fill="none" stroke="url(#oro)" strokeLinecap="round">
        <path d="M3 62 V16 C 3 8.8, 8.8 3, 16 3 H62" strokeWidth="1.2" />
        <path d="M10 54 V22 C 10 15.4, 15.4 10, 22 10 H54" strokeWidth="0.7" />
        <path d="M16 16 C 23 16, 27 20, 27 26 C 27 30, 24 32, 21.5 31.5 C 19 31, 18.6 28, 20.6 27" strokeWidth="1" />
        <path d="M16 16 C 16 23, 20 27, 26 27" strokeWidth="0.6" opacity="0.7" />
      </g>
      <circle cx="16" cy="16" r="2.6" fill="url(#rosa-empolvado)" stroke="url(#oro)" strokeWidth="0.6" />
      <circle cx="62" cy="3" r="1.2" fill="url(#oro)" />
      <circle cx="3" cy="62" r="1.2" fill="url(#oro)" />
    </svg>
  );
}

/** Marco fino con doble línea dorada y filigranas en las esquinas. */
export default function Marco({ className = '', children, as: Etiqueta = 'div', ...resto }) {
  return (
    <Etiqueta className={`marco ${className}`} {...resto}>
      <span className="marco__linea" aria-hidden="true" />
      <Esquina posicion="si" />
      <Esquina posicion="sd" />
      <Esquina posicion="ii" />
      <Esquina posicion="id" />
      {children}
    </Etiqueta>
  );
}
