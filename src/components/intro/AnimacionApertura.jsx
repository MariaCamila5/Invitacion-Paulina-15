import { useEffect, useRef, useState } from 'react';
import { invitacion } from '../../config/invitacion.js';
import SobreCerrado from './SobreCerrado.jsx';
import Destellos from '../decoracion/Destellos.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import './AnimacionApertura.css';

// Duración de cada fase (ms desde el clic)
const TIEMPOS = { revelar: 1300, salir: 2750, terminar: 3900 };
const TIEMPOS_REDUCIDOS = { revelar: 300, salir: 900, terminar: 1500 };

/**
 * Primera pantalla: tarjeta cerrada + botón "ABRIR INVITACIÓN".
 * Al pulsar: inicia la música (dentro del clic, como exigen los
 * navegadores), abre el sobre, saca la carta y da paso a la invitación.
 */
export default function AnimacionApertura({ onAbrir, onRevelar, onTerminar }) {
  const [fase, setFase] = useState('cerrado');
  const temporizadores = useRef([]);
  const botonRef = useRef(null);
  const { quinceanera, sobre, evento } = invitacion;

  useEffect(() => {
    botonRef.current?.focus({ preventScroll: true });
    const lista = temporizadores.current;
    return () => lista.forEach(clearTimeout);
  }, []);

  const abrir = () => {
    if (fase !== 'cerrado') return;

    // La música debe iniciarse en este mismo clic
    onAbrir?.();

    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = reducido ? TIEMPOS_REDUCIDOS : TIEMPOS;

    setFase('abriendo');
    temporizadores.current.push(
      setTimeout(() => setFase('revelando'), t.revelar),
      setTimeout(() => {
        setFase('saliendo');
        onRevelar?.();
      }, t.salir),
      setTimeout(() => onTerminar?.(), t.terminar),
    );
  };

  return (
    <section className={`apertura apertura--${fase}`} aria-label={`Invitación de ${quinceanera.nombreCompleto}`}>
      <Destellos />

      <div className="apertura__contenido">
        <div className="apertura__encabezado">
          <Ornamento ancho={150} />
          <p className="apertura__mensaje">{sobre.mensaje}</p>
        </div>

        <SobreCerrado
          fase={fase}
          quinceanera={quinceanera}
          fechaCorta={evento.fechaCorta}
          onClick={abrir}
        />

        <div className="apertura__accion">
          <button
            ref={botonRef}
            type="button"
            className="boton-dorado apertura__boton"
            onClick={abrir}
            disabled={fase !== 'cerrado'}
          >
            {sobre.boton}
          </button>
          <p className="apertura__nota">Activa el sonido para una mejor experiencia</p>
        </div>
      </div>
    </section>
  );
}
