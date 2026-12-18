import { useEffect, useRef, useState } from 'react';
import { useInvitacionVisible } from '../../hooks/useInvitacionVisible.js';

/**
 * Hace aparecer suavemente su contenido cuando entra en pantalla.
 * Espera a que la invitación se haya abierto para no animar en oculto.
 */
export default function Revelar({ as: Etiqueta = 'div', retraso = 0, className = '', children, ...resto }) {
  const ref = useRef(null);
  const invitacionVisible = useInvitacionVisible();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!invitacionVisible || visible) return undefined;
    const nodo = ref.current;
    if (!nodo || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [invitacionVisible, visible]);

  return (
    <Etiqueta
      ref={ref}
      className={`revelar${visible ? ' es-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--retraso': `${retraso}ms` }}
      {...resto}
    >
      {children}
    </Etiqueta>
  );
}
