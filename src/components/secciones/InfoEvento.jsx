import { invitacion } from '../../config/invitacion.js';
import Marco from '../decoracion/Marco.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import { IconoCalendario, IconoReloj, IconoUbicacion, IconoMapa } from '../decoracion/Iconos.jsx';
import './InfoEvento.css';

export default function InfoEvento() {
  const { evento } = invitacion;
  const urlMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(evento.busquedaMapa)}`;

  return (
    <section className="seccion seccion--alterna" id="evento" aria-labelledby="titulo-evento">
      <div className="seccion__contenido">
        <Revelar>
          <span className="etiqueta">La celebración</span>
          <h2 className="titulo" id="titulo-evento">
            Información del evento
          </h2>
          <Ornamento ancho={170} />
        </Revelar>

        <Revelar retraso={150}>
          <Marco className="tarjeta evento">
            <ul className="evento__lista">
              <li className="evento__dato">
                <IconoCalendario className="evento__icono" />
                <span className="evento__nombre">Fecha</span>
                <span className="evento__valor">{evento.fechaTexto}</span>
              </li>
              <li className="evento__dato">
                <IconoReloj className="evento__icono" />
                <span className="evento__nombre">Hora</span>
                <span className="evento__valor">{evento.horaTexto}</span>
              </li>
              <li className="evento__dato">
                <IconoUbicacion className="evento__icono" />
                <span className="evento__nombre">Lugar</span>
                <span className="evento__valor">{evento.lugar}</span>
                <span className="evento__direccion">{evento.direccion}</span>
              </li>
            </ul>

            <a className="boton-dorado" href={urlMapa} target="_blank" rel="noopener noreferrer">
              <IconoMapa />
              Ver ubicación
            </a>
          </Marco>
        </Revelar>
      </div>
    </section>
  );
}
