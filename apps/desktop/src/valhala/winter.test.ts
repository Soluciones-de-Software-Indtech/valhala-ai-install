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

describe('suelo de nieve', () => {
  it('va pegado al borde inferior y no se mueve', () => {
    expect(WINTER_CSS).toContain('.valhala-snow-floor')
    // Sin animación propia: la nieve acumulada está quieta, y por eso sobrevive a
    // "reducir movimiento" cuando los copos se apagan.
    const bloque = WINTER_CSS.slice(WINTER_CSS.indexOf('.valhala-snow-floor {'))
    expect(bloque.slice(0, bloque.indexOf('}'))).not.toMatch(/animation/)
  })

  it('toma el color del modo claro aparte del de los copos', () => {
    // Si el suelo usara --valhala-snow-rgb, en modo claro saldría azul marino: una mancha de
    // tinta al pie de la ventana, no nieve.
    expect(WINTER_CSS).toContain('--valhala-floor-rgb')
    expect(WINTER_CSS).toContain('stop-color: rgb(var(--valhala-floor-rgb))')
  })

  it('se aclara hacia arriba, para que el borde lea como nieve iluminada', () => {
    for (const v of ['--valhala-floor-front-top', '--valhala-floor-front-bottom', '--valhala-floor-back-top', '--valhala-floor-back-bottom']) {
      expect(WINTER_CSS).toContain(v)
    }
  })
})
