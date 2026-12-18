import { useRef, useState } from 'react';
import { invitacion } from '../../config/invitacion.js';
import Marco from '../decoracion/Marco.jsx';
import Ornamento from '../decoracion/Ornamento.jsx';
import Revelar from '../decoracion/Revelar.jsx';
import { IconoWhatsApp } from '../decoracion/Iconos.jsx';
import './Confirmacion.css';

/**
 * Confirmación de asistencia: el invitado escribe su nombre, elige Sí o No
 * y el botón abre WhatsApp con el mensaje ya redactado con esas respuestas.
 */
export default function Confirmacion() {
  const { confirmacion } = invitacion;
  const [nombre, setNombre] = useState('');
  const [asistencia, setAsistencia] = useState(''); // 'si' | 'no'
  const [errores, setErrores] = useState({});
  const nombreRef = useRef(null);
  const opcionesRef = useRef(null);

  const nombreLimpio = nombre.trim().replace(/\s+/g, ' ');
  const completo = nombreLimpio.length >= 2 && asistencia !== '';

  const plantilla = asistencia === 'no' ? confirmacion.mensajeNo : confirmacion.mensajeSi;
  const mensaje = plantilla.replaceAll('{nombre}', nombreLimpio);
  // wa.me abre la app en el celular y WhatsApp Web / Escritorio en el computador
  const urlWhatsApp = `https://wa.me/${confirmacion.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  const validar = (evento) => {
    if (completo) return; // el enlace se abre con el mensaje listo
    evento.preventDefault();
    const nuevos = {
      nombre: nombreLimpio.length < 2,
      asistencia: asistencia === '',
    };
    setErrores(nuevos);
    if (nuevos.nombre) nombreRef.current?.focus();
    else opcionesRef.current?.querySelector('input')?.focus();
  };

  return (
    <section className="seccion seccion--alterna" id="confirmacion" aria-labelledby="titulo-confirmacion">
      <div className="seccion__contenido">
        <Revelar>
          <Marco className="tarjeta confirmacion">

            <span className="etiqueta">Confirma tu asistencia</span>
            <h2 className="confirmacion__titulo texto-script texto-oro" id="titulo-confirmacion">
              ¿Me acompañas?
            </h2>
            <Ornamento ancho={160} conRosa />
            <p className="parrafo confirmacion__texto">{confirmacion.texto}</p>

            <form className="rsvp" noValidate onSubmit={(e) => e.preventDefault()}>
              <div className="rsvp__campo">
                <label className="rsvp__etiqueta" htmlFor="rsvp-nombre">
                  {confirmacion.campoNombre}
                </label>
                <input
                  ref={nombreRef}
                  id="rsvp-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  maxLength={80}
                  placeholder={confirmacion.ayudaNombre}
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (errores.nombre) setErrores((x) => ({ ...x, nombre: false }));
                  }}
                  aria-invalid={errores.nombre || undefined}
                  aria-describedby={errores.nombre ? 'rsvp-error-nombre' : undefined}
                  className="rsvp__entrada"
                />
                {errores.nombre && (
                  <p className="rsvp__error" id="rsvp-error-nombre" role="alert">
                    Por favor, escribe tu nombre.
                  </p>
                )}
              </div>

              <fieldset className="rsvp__campo rsvp__grupo" ref={opcionesRef} aria-invalid={errores.asistencia || undefined}>
                <legend className="rsvp__etiqueta">{confirmacion.pregunta}</legend>
                <div className="rsvp__opciones">
                  {[
                    { valor: 'si', texto: confirmacion.opcionSi },
                    { valor: 'no', texto: confirmacion.opcionNo },
                  ].map((op) => (
                    <label key={op.valor} className={`rsvp__opcion${asistencia === op.valor ? ' rsvp__opcion--activa' : ''}`}>
                      <input
                        type="radio"
                        name="asistencia"
                        value={op.valor}
                        checked={asistencia === op.valor}
                        onChange={() => {
                          setAsistencia(op.valor);
                          if (errores.asistencia) setErrores((x) => ({ ...x, asistencia: false }));
                        }}
                      />
                      <span className="rsvp__marca" aria-hidden="true">
                        {op.valor === 'si' ? (
                          <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" /></svg>
                        )}
                      </span>
                      {op.texto}
                    </label>
                  ))}
                </div>
                {errores.asistencia && (
                  <p className="rsvp__error" role="alert">
                    Elige si podrás asistir.
                  </p>
                )}
              </fieldset>

              <a
                className={`boton-dorado rsvp__boton${completo ? '' : ' rsvp__boton--pendiente'}`}
                href={urlWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={validar}
              >
                <IconoWhatsApp />
                {confirmacion.boton}
              </a>
              <p className="rsvp__nota">{confirmacion.nota}</p>
            </form>

            <p className="confirmacion__numero">
              WhatsApp · <a href={`tel:+${confirmacion.whatsapp}`}>{confirmacion.numeroVisible}</a>
            </p>
          </Marco>
        </Revelar>
      </div>
    </section>
  );
}
