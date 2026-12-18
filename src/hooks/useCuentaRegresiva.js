import { useEffect, useState } from 'react';

const SEGUNDO = 1000;
const MINUTO = 60 * SEGUNDO;
const HORA = 60 * MINUTO;
const DIA = 24 * HORA;

function desglosar(restante) {
  return {
    dias: Math.floor(restante / DIA),
    horas: Math.floor((restante % DIA) / HORA),
    minutos: Math.floor((restante % HORA) / MINUTO),
    segundos: Math.floor((restante % MINUTO) / SEGUNDO),
  };
}

/**
 * Cuenta regresiva hasta una fecha ISO con zona horaria
 * (por ejemplo '2027-01-30T19:00:00-05:00', hora de Colombia).
 * Se recalcula cada segundo a partir del reloj real, así que no
 * acumula desfases, y se detiene al llegar al momento del evento.
 */
export function useCuentaRegresiva(fechaISO) {
  const objetivo = new Date(fechaISO).getTime();
  const [restante, setRestante] = useState(() => Math.max(0, objetivo - Date.now()));

  useEffect(() => {
    let temporizador;

    const actualizar = () => {
      const r = Math.max(0, objetivo - Date.now());
      setRestante(r);
      if (r > 0) {
        // Sincronizar con el cambio exacto de segundo
        temporizador = setTimeout(actualizar, r % SEGUNDO || SEGUNDO);
      }
    };

    actualizar();
    return () => clearTimeout(temporizador);
  }, [objetivo]);

  return { ...desglosar(restante), terminado: restante <= 0 };
}
