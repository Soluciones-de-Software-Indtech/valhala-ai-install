import { describe, expect, it } from 'vitest'

import { brandLiveText, brandText, PRODUCT_NAME } from './brand'

describe('Valhala brand', () => {
  it('reemplaza Hermes, Hermes Desktop y Hermes Agent', () => {
    expect(brandText('Hermes couldn’t start')).toBe(`${PRODUCT_NAME} couldn’t start`)
    expect(brandText('Update Hermes Desktop')).toBe(`Update ${PRODUCT_NAME}`)
    expect(brandText('Hermes Agent backend')).toBe(`${PRODUCT_NAME} backend`)
    expect(brandText('Hermes’ background service')).toBe(`${PRODUCT_NAME}’s background service`)
    expect(brandText("Hermes's tools")).toBe(`${PRODUCT_NAME}'s tools`)
  })

  it('marca el texto guía del editor en la app y lo deja intacto en las pruebas heredadas', () => {
    expect(brandLiveText('Dale una tarea a Hermes', true)).toBe('Dale una tarea a Valhala AI')
    expect(brandLiveText('Dale una tarea a Hermes', false)).toBe('Dale una tarea a Hermes')
  })

  it('llama Valhala Market al catálogo', () => {
    expect(brandText('Hermes Market')).toBe('Valhala Market')
  })

  it('deja intactos Hermes Cloud, identificadores y rutas', () => {
    expect(brandText('Sign in to Hermes Cloud')).toBe('Sign in to Hermes Cloud')
    expect(brandText('run hermes setup in ~/.hermes')).toBe('run valhala setup in ~/.hermes')
    expect(brandText('HermesClient')).toBe('HermesClient')
  })
})

describe('Valhala frases fijas', () => {
  it('traduce frases exactas solo en español', async () => {
    const { localizeFixed } = await import('./brand')
    expect(localizeFixed('No background', 'es')).toBe('Sin fondo')
    expect(localizeFixed('No background', 'en')).toBe('No background')
    expect(localizeFixed('No background processes to stop.', 'es')).toBe('No background processes to stop.')
    expect(localizeFixed('Contraer: This device', 'es')).toBe('Contraer: Este equipo')
    expect(localizeFixed('Contraer: This device', 'en')).toBe('Contraer: This device')
  })
})

describe('Valhala comandos visibles', () => {
  it('muestra valhala en los comandos sugeridos y deja rutas y nombres sueltos', async () => {
    const { brandCommands, brandText } = await import('./brand')
    expect(brandCommands('Use hermes gateway status for recovery.')).toBe('Use valhala gateway status for recovery.')
    expect(brandCommands('run `hermes mcp-serve`')).toBe('run `valhala mcp-serve`')
    expect(brandCommands('~/.hermes/bin/hermes gateway run')).toBe('~/.hermes/bin/hermes gateway run')
    expect(brandCommands('the hermes home')).toBe('the hermes home')
    expect(brandText('Hermes needs `hermes setup`')).toBe('Valhala AI needs `valhala setup`')
  })
})
