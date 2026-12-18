import { invitacion } from '../../config/invitacion.js';
import Marco from '../decoracion/Marco.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import EsquinasRosas from '../decoracion/EsquinasRosas.jsx';
import Petalos from '../decoracion/Petalos.jsx';
import Destellos from '../decoracion/Destellos.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import './Portada.css';

/** Medallón con monograma (se usa cuando no hay fotografía de portada). */
function Medallon({ inicial }) {
  return (
    <svg className="portada__medallon" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <circle cx="80" cy="80" r="76" fill="none" stroke="url(#oro)" strokeWidth="1.4" />
      <circle cx="80" cy="80" r="70" fill="none" stroke="url(#oro)" strokeWidth="0.6" />
      <circle cx="80" cy="80" r="62" fill="#FFFCF7" stroke="url(#oro)" strokeWidth="0.6" strokeDasharray="1.5 3.5" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <circle key={i} cx={80 + 73 * Math.cos(a)} cy={80 + 73 * Math.sin(a)} r="1" fill="url(#oro)" />;
      })}
      <text x="80" y="98" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="68" fill="url(#oro)">
        {inicial}
      </text>
      <text x="80" y="126" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="12" letterSpacing="5" fill="#B08D57">
        XV
      </text>
    </svg>
  );
}

function desplazarAlMensaje() {
  document.getElementById('mensaje')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Portada() {
  const { quinceanera, portada, evento, fotos } = invitacion;

  return (
    <header className="portada" id="inicio">
      <Petalos />
      <Destellos />
      <Marco className="portada__marco">
        <EsquinasRosas />

        <div className="portada__contenido">
          <Revelar as="p" className="etiqueta" retraso={150}>
            {portada.celebracion}
          </Revelar>

          <Revelar retraso={300} className="portada__retrato">
            {fotos.portada ? (
              <div className="portada__foto">
                <img src={fotos.portada} alt={quinceanera.nombreCompleto} />
              </div>
            ) : (
              <Medallon inicial={quinceanera.inicial} />
            )}
          </Revelar>

          <Revelar as="h1" retraso={500} className="portada__nombre">
            <span className="portada__nombre-script texto-script texto-oro">{quinceanera.nombre}</span>
            <span className="portada__apellidos">{quinceanera.apellidos}</span>
          </Revelar>

          <Revelar retraso={700}>
            <Ornamento ancho={220} conRosa />
          </Revelar>

          <Revelar retraso={850} className="portada__fecha" aria-label={`${evento.fechaTexto}, ${evento.horaTexto}`}>
            <span className="portada__fecha-lado">{evento.diaSemana}</span>
            <span className="portada__fecha-dia">{evento.dia}</span>
            <span className="portada__fecha-lado">
              {evento.mes} <br /> {evento.anio}
            </span>
          </Revelar>

          <Revelar as="p" retraso={1000} className="portada__hora">
            {evento.horaTexto}
          </Revelar>
        </div>
      </Marco>

      <button type="button" className="portada__desliza" onClick={desplazarAlMensaje}>
        <span>Desliza</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}
