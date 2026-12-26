import { describe, expect, it } from 'vitest'

import { isWinterSeason, winterEnabled } from './winter'
import { WINTER_CSS } from './winter-look'

describe('temporada del adorno de invierno', () => {
  it('está encendido en diciembre', () => {
    expect(isWinterSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isWinterSeason(new Date(2026, 11, 25))).toBe(true)
    expect(isWinterSeason(new Date(2026, 11, 31))).toBe(true)
  })

  it('llega hasta Reyes y ahí se apaga', () => {
    expect(isWinterSeason(new Date(2027, 0, 1))).toBe(true)
    expect(isWinterSeason(new Date(2027, 0, 6))).toBe(true)
    expect(isWinterSeason(new Date(2027, 0, 7))).toBe(false)
  })

  it('el resto del año no existe', () => {
    for (const month of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      expect(isWinterSeason(new Date(2027, month, 15))).toBe(false)
    }
  })

  it('en las pruebas nunca se pinta, para no cambiar las capturas heredadas de Nous', () => {
    expect(winterEnabled(new Date(2026, 11, 25))).toBe(false)
  })
})

describe('CSS del adorno', () => {
  it('no recibe clics y se queda debajo de los diálogos', () => {
    expect(WINTER_CSS).toContain('pointer-events: none')
    expect(WINTER_CSS).toContain('z-index: 45')
  })

  it('respeta "reducir movimiento"', () => {
    expect(WINTER_CSS).toContain('prefers-reduced-motion: reduce')
  })

  it('solo anima transform, que resuelve la tarjeta gráfica', () => {
    const animated = WINTER_CSS.match(/^\s+(from|to|\d+%.*?)\s*\{[^}]*\}/gm) ?? []
    expect(animated.length).toBeGreaterThan(0)

    for (const frame of animated) {
      expect(frame).toMatch(/transform:/)
    }
  })
})
