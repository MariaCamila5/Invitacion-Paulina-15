/** Íconos de línea dorada para la información del evento y el vestuario. */

const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'url(#oro)',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export function IconoCalendario(props) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="11" width="32" height="29" rx="3" />
      <path d="M8 19 H40 M16 7 V14 M32 7 V14" />
      <path d="M24 25.5 l1.6 3.3 3.6 .5 -2.6 2.5 .6 3.6 -3.2 -1.7 -3.2 1.7 .6 -3.6 -2.6 -2.5 3.6 -.5 Z" />
    </svg>
  );
}

export function IconoReloj(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="25" r="15" />
      <circle cx="24" cy="25" r="11.5" strokeWidth="0.7" />
      <path d="M24 17 V25 L29.5 28.5" />
      <path d="M20 7 H28 M24 7 V10" />
    </svg>
  );
}

export function IconoUbicacion(props) {
  return (
    <svg {...base} {...props}>
      <path d="M24 42 C 24 42, 37 29.5, 37 19.5 C 37 12.3, 31.2 6.5, 24 6.5 C 16.8 6.5, 11 12.3, 11 19.5 C 11 29.5, 24 42, 24 42 Z" />
      <circle cx="24" cy="19.5" r="5" />
    </svg>
  );
}

export function IconoMapa(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function IconoWhatsApp(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

/** Saco de traje formal con corbatín */
export function IconoTraje(props) {
  return (
    <svg viewBox="0 0 64 72" fill="none" stroke="url(#oro)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M22 8 C 15 10, 10 12.5, 8.5 19 L 7 66 H 57 L 55.5 19 C 54 12.5, 49 10, 42 8" />
      <path d="M22 8 L 32 31 L 42 8" />
      <path d="M22 8 L 18 22 L 24 25 L 20 30 L 32 50" />
      <path d="M42 8 L 46 22 L 40 25 L 44 30 L 32 50" />
      <path d="M32 31 V 66" />
      <path d="M26 15.5 L 32 18.5 L 26 21.5 Z M38 15.5 L 32 18.5 L 38 21.5 Z" fill="url(#oro)" />
      <circle cx="32" cy="18.5" r="1.4" fill="url(#oro)" />
      <circle cx="32" cy="55" r="1.3" fill="url(#oro)" />
      <circle cx="32" cy="61" r="1.3" fill="url(#oro)" />
      <path d="M13 44 H 21 M43 44 H 51" />
      <path d="M48 23 l 3 -1.5" />
    </svg>
  );
}

/** Vestido de gala */
export function IconoVestido(props) {
  return (
    <svg viewBox="0 0 64 72" fill="none" stroke="url(#oro)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M25 6 L 24 17 C 22.5 21, 23 25, 25 28.5" />
      <path d="M39 6 L 40 17 C 41.5 21, 41 25, 39 28.5" />
      <path d="M24 17 C 27 20.5, 37 20.5, 40 17" />
      <path d="M25 28.5 H 39" />
      <path d="M25 28.5 C 22 40, 14 54, 7 66 C 20 69.5, 44 69.5, 57 66 C 50 54, 42 40, 39 28.5" />
      <path d="M29 31 C 27 44, 23 56, 19 67.5" opacity="0.55" />
      <path d="M35 31 C 37 44, 41 56, 45 67.5" opacity="0.55" />
      <path d="M32 31 V 68.5" opacity="0.4" />
      <circle cx="32" cy="28.5" r="1.6" fill="url(#oro)" />
    </svg>
  );
}

/** Sobre con sello rosado (lluvia de sobres) */
export function IconoSobre(props) {
  return (
    <svg viewBox="0 0 72 52" fill="none" stroke="url(#oro)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <rect x="4" y="8" width="64" height="40" rx="3" />
      <path d="M4.5 9.5 L36 31 L67.5 9.5" />
      <path d="M5 47 L28 26 M67 47 L44 26" strokeWidth="0.8" opacity="0.7" />
      <path d="M12 3 v4 M10 5 h4 M60 2 v3 M58.5 3.5 h3" strokeWidth="0.9" opacity="0.8" />
      <circle cx="36" cy="31" r="6.5" fill="url(#rosa-empolvado)" stroke="url(#oro)" strokeWidth="0.9" />
      <path d="M36 34.2 c -3.2 -2.2 -3.6 -4.2 -2.4 -5.2 c 1 -0.8 2 -0.3 2.4 0.5 c 0.4 -0.8 1.4 -1.3 2.4 -0.5 c 1.2 1 0.8 3 -2.4 5.2 Z" fill="#FFFCF7" stroke="none" />
    </svg>
  );
}
