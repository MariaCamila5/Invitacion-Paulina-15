import { createContext, useContext } from 'react';

/** Indica si la invitación principal ya se reveló (tras abrir la tarjeta). */
export const InvitacionVisibleContext = createContext(true);

export function useInvitacionVisible() {
  return useContext(InvitacionVisibleContext);
}
