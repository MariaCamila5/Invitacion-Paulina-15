import Sello from '../decoracion/Sello.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import './SobreCerrado.css';

/**
 * Tarjeta cerrada: sobre de papel champaña con solapa, carta interior
 * y sello de lacre dorado. El estado visual depende de la fase:
 * 'cerrado' → 'abriendo' → 'revelando' → 'saliendo'.
 */
export default function SobreCerrado({ fase, quinceanera, fechaCorta, onClick }) {
  return (
    <div className={`sobre sobre--${fase}`} onClick={onClick} aria-hidden="true">
      <div className="sobre__cuerpo">
        {/* Interior del sobre */}
        <div className="sobre__fondo" />

        {/* Carta que sale del sobre */}
        <div className="sobre__carta">
          <span className="sobre__carta-linea" />
          <div className="sobre__carta-contenido">
            <span className="sobre__carta-xv">XV</span>
            <span className="sobre__carta-nombre texto-script texto-oro">{quinceanera.nombre}</span>
            <Ornamento ancho={130} />
            <span className="sobre__carta-fecha">{fechaCorta}</span>
          </div>
        </div>

        {/* Bolsillo frontal */}
        <svg className="sobre__frente" viewBox="0 0 400 276" preserveAspectRatio="none" focusable="false">
          <path d="M0 0 L200 150 L400 0 V276 H0 Z" fill="url(#papel-sobre)" />
          <path d="M0 276 L186 160 M400 276 L214 160" stroke="#C9AE80" strokeWidth="0.8" opacity="0.55" fill="none" />
          <path d="M2 1.5 L200 149 L398 1.5" fill="none" stroke="url(#oro)" strokeWidth="1.4" />
          <path d="M10 14 V266 H390 V14" fill="none" stroke="url(#oro)" strokeWidth="0.8" opacity="0.6" />
        </svg>

        <div className="sobre__nombre">
          <span className="texto-script texto-oro">{quinceanera.nombre}</span>
        </div>

        {/* Solapa con dos caras (exterior e interior) */}
        <div className="sobre__solapa">
          <svg className="sobre__solapa-cara" viewBox="0 0 400 160" preserveAspectRatio="none" focusable="false">
            <path d="M0 0 H400 L214 149 Q200 160 186 149 Z" fill="url(#papel-solapa)" />
            <path d="M8 4 L193 148 Q200 153 207 148 L392 4" fill="none" stroke="url(#oro)" strokeWidth="1.4" />
            <path d="M28 8 L200 140 L372 8" fill="none" stroke="url(#oro)" strokeWidth="0.6" opacity="0.6" />
          </svg>
          <svg className="sobre__solapa-cara sobre__solapa-cara--interior" viewBox="0 0 400 160" preserveAspectRatio="none" focusable="false">
            <path d="M0 160 H400 L214 11 Q200 0 186 11 Z" fill="url(#papel-interior)" />
            <path d="M24 154 L200 18 L376 154" fill="none" stroke="url(#oro)" strokeWidth="0.7" opacity="0.5" />
          </svg>
        </div>

        <div className="sobre__sello">
          <Sello inicial={quinceanera.inicial} />
        </div>
      </div>
    </div>
  );
}
