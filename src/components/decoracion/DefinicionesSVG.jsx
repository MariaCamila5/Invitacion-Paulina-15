/**
 * Degradados compartidos por todos los recursos gráficos SVG
 * (dorado metálico, pétalos y hojas). Se definen una sola vez.
 */
export default function DefinicionesSVG() {
  return (
    <svg className="svg-definiciones" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="oro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8A6A3D" />
          <stop offset="0.3" stopColor="#B08D57" />
          <stop offset="0.52" stopColor="#E6CF9F" />
          <stop offset="0.75" stopColor="#B08D57" />
          <stop offset="1" stopColor="#9A7646" />
        </linearGradient>

        <linearGradient id="oro-horizontal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B08D57" stopOpacity="0" />
          <stop offset="0.2" stopColor="#B08D57" />
          <stop offset="0.5" stopColor="#E0C795" />
          <stop offset="0.8" stopColor="#B08D57" />
          <stop offset="1" stopColor="#B08D57" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="oro-sello" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#F1DFB6" />
          <stop offset="0.45" stopColor="#C9A66B" />
          <stop offset="0.8" stopColor="#A07D48" />
          <stop offset="1" stopColor="#7E6036" />
        </radialGradient>

        <radialGradient id="rosa-petalo" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#B04052" />
          <stop offset="0.55" stopColor="#8F2635" />
          <stop offset="1" stopColor="#6A1724" />
        </radialGradient>

        <linearGradient id="oro-hoja" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8BD8A" />
          <stop offset="1" stopColor="#9A7646" />
        </linearGradient>

        <linearGradient id="papel-sobre" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E9D8" />
          <stop offset="1" stopColor="#E9DCC7" />
        </linearGradient>

        <linearGradient id="papel-solapa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFE3CF" />
          <stop offset="1" stopColor="#F7EEDF" />
        </linearGradient>

        <linearGradient id="papel-interior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2D0B2" />
          <stop offset="1" stopColor="#EADBC2" />
        </linearGradient>

        <radialGradient id="rosa-empolvado" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#F2D2CE" />
          <stop offset="0.55" stopColor="#D9A5A0" />
          <stop offset="1" stopColor="#BF8580" />
        </radialGradient>

      </defs>
    </svg>
  );
}
