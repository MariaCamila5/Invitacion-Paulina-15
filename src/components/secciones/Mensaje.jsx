import { invitacion } from '../../config/invitacion.js';
import Marco from '../decoracion/Marco.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import './Mensaje.css';

export default function Mensaje() {
  const { mensaje, quinceanera } = invitacion;

  return (
    <section className="seccion seccion--alterna" id="mensaje" aria-labelledby="titulo-mensaje">
      <div className="seccion__contenido">
        <Revelar>
          <Marco className="tarjeta mensaje">
            <span className="etiqueta" id="titulo-mensaje">
              Te invito
            </span>
            <Ornamento ancho={170} conRosa />
            <p className="mensaje__texto">
              <span className="mensaje__comilla texto-oro" aria-hidden="true">
                “
              </span>
              {mensaje}
            </p>
            <p className="mensaje__firma texto-script texto-oro">{quinceanera.nombre}</p>
          </Marco>
        </Revelar>
      </div>
    </section>
  );
}
