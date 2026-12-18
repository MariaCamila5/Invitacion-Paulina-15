import { useEffect, useState } from 'react';
import { invitacion } from './config/invitacion.js';
import { useAudio } from './hooks/useAudio.js';
import { InvitacionVisibleContext } from './hooks/useInvitacionVisible.js';

import DefinicionesSVG from './components/decoracion/DefinicionesSVG.jsx';
import AnimacionApertura from './components/intro/AnimacionApertura.jsx';
import ReproductorMusica from './components/musica/ReproductorMusica.jsx';

import Portada from './components/secciones/Portada.jsx';
import Mensaje from './components/secciones/Mensaje.jsx';
import Galeria from './components/secciones/Galeria.jsx';
import CuentaRegresiva from './components/secciones/CuentaRegresiva.jsx';
import InfoEvento from './components/secciones/InfoEvento.jsx';
import CodigoVestuario from './components/secciones/CodigoVestuario.jsx';
import Confirmacion from './components/secciones/Confirmacion.jsx';
import Despedida from './components/secciones/Despedida.jsx';

export default function App() {
  const [introActiva, setIntroActiva] = useState(true);
  const [revelada, setRevelada] = useState(false);
  const audio = useAudio(invitacion.musica.src, invitacion.musica.volumen);

  // Siempre empezar desde arriba
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  // Bloquear el desplazamiento mientras la tarjeta está cerrada
  useEffect(() => {
    document.body.classList.toggle('bloqueado', introActiva);
    return () => document.body.classList.remove('bloqueado');
  }, [introActiva]);

  return (
    <>
      <DefinicionesSVG />

      <InvitacionVisibleContext.Provider value={revelada}>
        <main
          className={`invitacion${revelada ? ' invitacion--visible' : ''}`}
          aria-hidden={!revelada}
        >
          <Portada />
          <Mensaje />
          <Galeria />
          <CuentaRegresiva />
          <InfoEvento />
          <CodigoVestuario />
          <Confirmacion />
          <Despedida />
        </main>
      </InvitacionVisibleContext.Provider>

      {introActiva && (
        <AnimacionApertura
          onAbrir={audio.reproducir}
          onRevelar={() => setRevelada(true)}
          onTerminar={() => setIntroActiva(false)}
        />
      )}

      {revelada && <ReproductorMusica audio={audio} />}
    </>
  );
}
