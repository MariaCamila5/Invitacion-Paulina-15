import { flores } from '../../config/flores.js';

/**
 * Ramillete de acuarela que combina rosas rojas y rosas rosadas.
 *
 * tipo:   'esquina' (para esquinas de tarjetas) u 'horizontal' (centrado)
 * espejo: 'h' (horizontal), 'v' (vertical) o 'hv' para cualquier esquina.
 */
const GIROS = { h: 'scaleX(-1)', v: 'scaleY(-1)', hv: 'scale(-1, -1)' };

export default function RamoRosas({ ancho = 120, tipo = 'esquina', espejo, className = '', style }) {
  const imagen = tipo === 'horizontal' ? flores.ramoHorizontal : flores.ramoEsquina;
  return (
    <img
      className={`ramo ramo--${tipo} ${className}`}
      src={imagen}
      width={ancho}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable="false"
      style={{ transform: espejo ? GIROS[espejo] : undefined, height: 'auto', ...style }}
    />
  );
}
