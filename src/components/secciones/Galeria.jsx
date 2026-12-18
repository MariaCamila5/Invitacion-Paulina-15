import { invitacion } from '../../config/invitacion.js';
import Ornamento from '../decoracion/Ornamento.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import './Galeria.css';

/**
 * Galería opcional. Solo aparece si hay fotografías en
 * invitacion.fotos.galeria (src/config/invitacion.js).
 */
export default function Galeria() {
  const fotos = invitacion.fotos.galeria.filter((f) => f && f.src);
  if (fotos.length === 0) return null;

  return (
    <section className="seccion" id="galeria" aria-labelledby="titulo-galeria">
      <div className="seccion__contenido">
        <Revelar>
          <span className="etiqueta">Momentos</span>
          <h2 className="titulo" id="titulo-galeria">
            Mis recuerdos
          </h2>
          <Ornamento ancho={170} />
        </Revelar>

        <div className={`galeria galeria--${Math.min(fotos.length, 3)}`}>
          {fotos.map((foto, i) => (
            <Revelar key={foto.src} retraso={i * 120} className="galeria__item">
              <img src={foto.src} alt={foto.alt || `Fotografía ${i + 1} de ${invitacion.quinceanera.nombre}`} loading="lazy" decoding="async" />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
