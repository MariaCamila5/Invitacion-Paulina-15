import { invitacion } from '../../config/invitacion.js';
import { useCuentaRegresiva } from '../../hooks/useCuentaRegresiva.js';
import Ornamento from '../decoracion/Ornamento.jsx';
import Rosa from '../decoracion/Rosa.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import Marco from '../decoracion/Marco.jsx';
import EsquinasRosas from '../decoracion/EsquinasRosas.jsx';
import './CuentaRegresiva.css';

const dosDigitos = (n) => String(n).padStart(2, '0');

function Unidad({ valor, etiqueta }) {
  return (
    <div className="cuenta__unidad">
      <span className="cuenta__numero" key={valor}>
        {valor}
      </span>
      <span className="cuenta__etiqueta">{etiqueta}</span>
    </div>
  );
}

export default function CuentaRegresiva() {
  const { evento, cuentaRegresiva } = invitacion;
  const { dias, horas, minutos, segundos, terminado } = useCuentaRegresiva(evento.fechaISO);

  return (
    <section className="seccion" id="cuenta-regresiva" aria-labelledby="titulo-cuenta">
      <div className="seccion__contenido">
        <Marco className="tarjeta con-rosas cuenta__tarjeta">
        <EsquinasRosas />
        <Revelar>
          <span className="etiqueta">Cuenta regresiva</span>
          <h2 className="titulo" id="titulo-cuenta">
            {terminado ? cuentaRegresiva.mensajeFinal : cuentaRegresiva.titulo}
          </h2>
          <Ornamento ancho={170} />
        </Revelar>

        {terminado ? (
          <Revelar className="cuenta__final">
            <Rosa tamano={34} />
            <p className="cuenta__final-texto">{cuentaRegresiva.mensajeFinalDetalle}</p>
          </Revelar>
        ) : (
          <Revelar retraso={150}>
            <div className="cuenta" role="timer" aria-live="off">
              <Unidad valor={dias} etiqueta={dias === 1 ? 'Día' : 'Días'} />
              <span className="cuenta__separador" aria-hidden="true">
                ◆
              </span>
              <Unidad valor={dosDigitos(horas)} etiqueta="Horas" />
              <span className="cuenta__separador" aria-hidden="true">
                ◆
              </span>
              <Unidad valor={dosDigitos(minutos)} etiqueta="Min" />
              <span className="cuenta__separador" aria-hidden="true">
                ◆
              </span>
              <Unidad valor={dosDigitos(segundos)} etiqueta="Seg" />
            </div>
            <p className="cuenta__pie">
              para el {evento.fechaTexto.toLowerCase()} · {evento.horaTexto}
            </p>
          </Revelar>
        )}
        </Marco>
      </div>
    </section>
  );
}
