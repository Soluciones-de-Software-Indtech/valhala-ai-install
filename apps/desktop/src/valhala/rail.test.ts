import { describe, expect, it } from 'vitest'

import { VALHALA_RAIL_ITEMS, valhalaRailEntry, withValhalaRailItems } from './rail'

const upstream = ['connections', 'capabilities', 'artifacts', 'cron'].map(id => ({ id }))
const make = (item: (typeof VALHALA_RAIL_ITEMS)[number]) => ({ id: item.id })

describe('barra de Valhala', () => {
  it('pone Mensajería tras Conexiones y la Bandeja tras la Biblioteca', () => {
    expect(withValhalaRailItems(upstream, make, true, true).map(i => i.id)).toEqual([
      'connections',
      'messaging',
      'capabilities',
      'artifacts',
      'inbox',
      'cron'
    ])
  })

  it('oculta la Bandeja si el backend no la ofrece', () => {
    expect(withValhalaRailItems(upstream, make, false, true).map(i => i.id)).not.toContain('inbox')
  })

  it('en las pruebas heredadas deja la barra de Nous', () => {
    expect(withValhalaRailItems(upstream, make, true).map(i => i.id)).toEqual(upstream.map(i => i.id))
  })

  it('marca activo el botón de la vista actual', () => {
    const labels = { inbox: 'Bandeja de entrada', messaging: 'Mensajería' }
    const messaging = VALHALA_RAIL_ITEMS.find(i => i.id === 'messaging')!

    expect(valhalaRailEntry(messaging, 'messaging', labels)).toMatchObject({
      active: true,
      label: 'Mensajería',
      route: '/messaging'
    })
    expect(valhalaRailEntry(messaging, 'chat', labels).active).toBe(false)
  })
})
