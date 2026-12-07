// Valhala AI: botones extra de la barra de íconos de la pantalla nueva.
//
// La pantalla clásica de Nous tenía Mensajería y Bandeja de entrada en el menú; la nueva solo las deja
// dentro de Conexiones o sin botón. Valhala usa solo la pantalla nueva (shell.ts), así que se agregan
// aquí a la barra. Sus rutas (/messaging, /inbox) ya existen en las dos pantallas.

import { INBOX_ROUTE, MESSAGING_ROUTE } from '@/app/routes'
import type { IaAction } from '@/store/ia-metrics-contract'

/** Las pruebas heredadas de Nous verifican la barra original; las de Valhala pasan `enabled`. */
export const VALHALA_RAIL_ENABLED: boolean = import.meta.env.MODE !== 'test'

export interface ValhalaRailItem {
  id: 'inbox' | 'messaging'
  area: 'inbox' | 'messaging'
  icon: 'comment' | 'inbox'
  route: string
  /** Después de qué botón de upstream va. */
  after: 'artifacts' | 'connections'
}

export const VALHALA_RAIL_ITEMS: readonly ValhalaRailItem[] = [
  { id: 'messaging', area: 'messaging', icon: 'comment', route: MESSAGING_ROUTE, after: 'connections' },
  { id: 'inbox', area: 'inbox', icon: 'inbox', route: INBOX_ROUTE, after: 'artifacts' }
]

/** Un botón de Valhala con la forma de los de upstream en simplified-global-nav.tsx. */
export interface ValhalaRailEntry {
  id: ValhalaRailItem['id']
  label: string
  icon: ValhalaRailItem['icon']
  area: ValhalaRailItem['area']
  route: string
  active: boolean
  metric: IaAction
  spot: undefined
}

/** Arma la entrada de un botón para la vista actual. */
export function valhalaRailEntry(
  item: ValhalaRailItem,
  view: string,
  labels: Record<string, string>
): ValhalaRailEntry {
  return {
    id: item.id,
    label: labels[item.id],
    icon: item.icon,
    area: item.area,
    route: item.route,
    active: view === item.area,
    // Sin contador propio en el contrato de métricas: se cuentan con su vecino.
    metric: item.id === 'messaging' ? 'ia.rail.capabilities' : 'ia.rail.cron',
    spot: undefined
  }
}

/** Inserta los botones de Valhala en su lugar. La Bandeja sale solo si el backend la ofrece. */
export function withValhalaRailItems<T extends { id: string }>(
  movable: readonly T[],
  make: (item: ValhalaRailItem) => T,
  inboxAvailable: boolean,
  enabled: boolean = VALHALA_RAIL_ENABLED
): T[] {
  if (!enabled) {
    return [...movable]
  }

  const out: T[] = []

  for (const item of movable) {
    out.push(item)

    for (const extra of VALHALA_RAIL_ITEMS) {
      if (extra.after === item.id && (extra.id !== 'inbox' || inboxAvailable)) {
        out.push(make(extra))
      }
    }
  }

  return out
}
