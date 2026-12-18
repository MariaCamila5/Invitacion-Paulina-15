import { invitacion } from '../../config/invitacion.js';
import Marco from '../decoracion/Marco.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import EsquinasRosas from '../decoracion/EsquinasRosas.jsx';
import Petalos from '../decoracion/Petalos.jsx';
import Destellos from '../decoracion/Destellos.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import './Despedida.css';

export default function Despedida() {
  const { despedida, quinceanera, evento } = invitacion;

  return (
    <footer className="seccion despedida" id="despedida">
      <Petalos />
      <Destellos />
      <div className="seccion__contenido">
        <Revelar>
          <Marco className="despedida__marco con-rosas">
            <EsquinasRosas />

            <h2 className="despedida__titulo texto-script texto-oro">{despedida.titulo}</h2>
            <Ornamento ancho={180} />
            <p className="parrafo despedida__texto">{despedida.texto}</p>

            <p className="despedida__firma-intro">{despedida.firma}</p>
            <p className="despedida__firma texto-script texto-oro">{quinceanera.nombre}</p>
            <p className="despedida__xv">XV · {evento.fechaCorta}</p>
          </Marco>
        </Revelar>
      </div>
    </footer>
  );
}
