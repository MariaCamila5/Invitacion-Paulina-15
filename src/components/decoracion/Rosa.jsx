import { flores } from '../../config/flores.js';

/** Botón de rosa roja en acuarela. Se usa como acento pequeño. */
export default function Rosa({ tamano = 26, giro = 0, className = '', style }) {
  return (
    <img
      className={`rosa ${className}`}
      src={flores.boton}
      width={tamano}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable="false"
      style={{ height: 'auto', transform: giro ? `rotate(${giro}deg)` : undefined, ...style }}
    />
  );
}
