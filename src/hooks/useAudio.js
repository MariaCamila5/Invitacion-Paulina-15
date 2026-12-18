import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Controla la música de fondo con un único elemento <audio> para toda la
 * invitación: la canción nunca se reinicia al desplazarse entre secciones.
 *
 * estado:
 *  - 'listo'          → archivo encontrado, esperando a que el invitado abra la tarjeta
 *  - 'reproduciendo'  → sonando
 *  - 'pausado'        → pausada por el invitado (o el navegador bloqueó el inicio)
 *  - 'no-disponible'  → aún no hay canción en /public/audio (el reproductor se oculta)
 */

// iOS no permite cambiar el volumen desde la web (solo con los botones del equipo)
function detectarVolumenAjustable() {
  try {
    const prueba = document.createElement('audio');
    prueba.volume = 0.5;
    return prueba.volume === 0.5;
  } catch {
    return false;
  }
}

export function useAudio(src, volumenInicial = 0.6) {
  const audioRef = useRef(null);
  const fundidoRef = useRef(null);
  const sonabaAntesDeOcultarRef = useRef(false);
  const volumenRef = useRef(volumenInicial);

  const [estado, setEstado] = useState(src ? 'listo' : 'no-disponible');
  const [volumen, setVolumenEstado] = useState(volumenInicial);
  const [volumenAjustable] = useState(detectarVolumenAjustable);

  // Crear el elemento de audio una sola vez
  useEffect(() => {
    if (!src) {
      setEstado('no-disponible');
      return undefined;
    }

    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volumenRef.current;

    const alReproducir = () => setEstado('reproduciendo');
    const alPausar = () => setEstado((e) => (e === 'no-disponible' ? e : 'pausado'));
    const alFallar = () => {
      setEstado('no-disponible');
      console.info(
        `[Invitación] No se encontró la canción en "${src}". Copia el archivo en public${src} (ver README).`,
      );
    };

    audio.addEventListener('play', alReproducir);
    audio.addEventListener('pause', alPausar);
    audio.addEventListener('error', alFallar);
    audio.src = src;
    audioRef.current = audio;

    return () => {
      clearInterval(fundidoRef.current);
      audio.pause();
      audio.removeEventListener('play', alReproducir);
      audio.removeEventListener('pause', alPausar);
      audio.removeEventListener('error', alFallar);
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, [src]);

  // Pausar si el invitado sale de la pestaña y reanudar al volver
  useEffect(() => {
    const alCambiarVisibilidad = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        sonabaAntesDeOcultarRef.current = !audio.paused;
        if (!audio.paused) audio.pause();
      } else if (sonabaAntesDeOcultarRef.current) {
        sonabaAntesDeOcultarRef.current = false;
        audio.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', alCambiarVisibilidad);
    return () => document.removeEventListener('visibilitychange', alCambiarVisibilidad);
  }, []);

  const intentarReproducir = useCallback((audio) => {
    const promesa = audio.play();
    if (promesa && typeof promesa.catch === 'function') {
      promesa.catch((error) => {
        if (error && error.name === 'NotAllowedError') {
          // El navegador bloqueó el inicio: el invitado puede pulsar el botón de música
          setEstado('pausado');
        } else if (error && error.name !== 'AbortError') {
          setEstado('no-disponible');
        }
      });
    }
  }, []);

  /**
   * Se llama directamente dentro del clic de "ABRIR INVITACIÓN"
   * (requisito de los navegadores para permitir el sonido).
   */
  const reproducir = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.error) return;

    clearInterval(fundidoRef.current);
    if (volumenAjustable) {
      // Entrada suave del volumen
      const destino = volumenRef.current;
      audio.volume = 0;
      const pasos = 30;
      let paso = 0;
      fundidoRef.current = setInterval(() => {
        paso += 1;
        audio.volume = Math.min(destino, (destino * paso) / pasos);
        if (paso >= pasos) clearInterval(fundidoRef.current);
      }, 60);
    }
    intentarReproducir(audio);
  }, [volumenAjustable, intentarReproducir]);

  const alternar = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      clearInterval(fundidoRef.current);
      audio.volume = volumenRef.current;
      intentarReproducir(audio);
    } else {
      audio.pause();
    }
  }, [intentarReproducir]);

  const cambiarVolumen = useCallback((valor) => {
    const v = Math.min(1, Math.max(0, Number(valor)));
    volumenRef.current = v;
    setVolumenEstado(v);
    clearInterval(fundidoRef.current);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  return {
    estado,
    reproduciendo: estado === 'reproduciendo',
    disponible: estado !== 'no-disponible',
    reproducir,
    alternar,
    volumen,
    cambiarVolumen,
    volumenAjustable,
  };
}
