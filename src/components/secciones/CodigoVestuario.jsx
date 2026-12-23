import { invitacion } from '../../config/invitacion.js';
import Ornamento from '../decoracion/Ornamento.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import Marco from '../decoracion/Marco.jsx';
import EsquinasRosas from '../decoracion/EsquinasRosas.jsx';
import Rosa from '../decoracion/Rosa.jsx';
import { IconoTraje, IconoVestido, IconoSobre } from '../decoracion/Iconos.jsx';
import './CodigoVestuario.css';

export default function CodigoVestuario() {
  const { vestuario, regalo } = invitacion;

  return (
    <section className="seccion" id="vestuario" aria-labelledby="titulo-vestuario">
      <div className="seccion__contenido">
        <Marco className="tarjeta con-rosas">
        <EsquinasRosas />
        <Revelar>
          <span className="etiqueta">Etiqueta</span>
          <h2 className="titulo" id="titulo-vestuario">
            {vestuario.titulo}
          </h2>
          <Ornamento ancho={170} />
        </Revelar>

        <Revelar retraso={150} className="vestuario">
          <div className="vestuario__figuras" aria-hidden="true">
            <IconoTraje className="vestuario__icono" />
            <span className="vestuario__centro">
              <Rosa tamano={28} />
              <span className="vestuario__muestra" title="Negro">
                <span />
              </span>
            </span>
            <IconoVestido className="vestuario__icono" />
          </div>

          <p className="vestuario__texto">{vestuario.texto}</p>
          <p className="vestuario__color">{vestuario.color}</p>
        </Revelar>

        <Revelar retraso={250} className="regalo">
          <Ornamento ancho={130} />
          <IconoSobre className="regalo__icono" />
          <span className="etiqueta">{regalo.etiqueta}</span>
          <p className="regalo__titulo texto-script texto-oro">{regalo.titulo}</p>
        </Revelar>
        </Marco>
      </div>
    </section>
  );
}
