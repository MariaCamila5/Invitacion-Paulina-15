import './ReproductorMusica.css';

/**
 * Control flotante de la música: pausar / reanudar, indicador animado
 * y volumen (solo en equipos que lo permiten; en iPhone se usa el
 * volumen del teléfono). Si aún no hay canción, no se muestra.
 */
export default function ReproductorMusica({ audio }) {
  if (!audio.disponible) return null;

  const { reproduciendo, alternar, volumen, cambiarVolumen, volumenAjustable } = audio;

  return (
    <div className={`reproductor${reproduciendo ? ' reproductor--sonando' : ''}`}>
      <button
        type="button"
        className="reproductor__boton"
        onClick={alternar}
        aria-label={reproduciendo ? 'Pausar la música' : 'Reproducir la música'}
        aria-pressed={reproduciendo}
      >
        <span className="reproductor__ecualizador" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <svg className="reproductor__icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {reproduciendo ? (
            <path d="M8 5.5h2.6v13H8zM13.4 5.5H16v13h-2.6z" fill="currentColor" />
          ) : (
            <path d="M8.5 5.2v13.6L19 12z" fill="currentColor" />
          )}
        </svg>
      </button>

      {volumenAjustable && (
        <label className="reproductor__volumen">
          <span className="solo-lectores">Volumen de la música</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volumen}
            onChange={(e) => cambiarVolumen(e.target.value)}
            style={{ '--nivel': `${volumen * 100}%` }}
          />
        </label>
      )}
    </div>
  );
}
