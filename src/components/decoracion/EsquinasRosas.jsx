import RamoRosas from './RamoRosas.jsx';
import './EsquinasRosas.css';

/**
 * Par de ramilletes en esquinas opuestas de una tarjeta:
 * arriba a la izquierda y abajo a la derecha (mismo estilo de la portada).
 * El contenedor debe tener position: relative.
 */
export default function EsquinasRosas() {
  return (
    <>
      <RamoRosas ancho={200} className="esquinas-rosas esquinas-rosas--sup" />
      <RamoRosas ancho={200} espejo="hv" className="esquinas-rosas esquinas-rosas--inf" />
    </>
  );
}
