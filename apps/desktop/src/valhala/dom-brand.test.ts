// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'

import { setRuntimeI18nLocale } from '@/i18n/runtime'

import { installDomBrand } from './dom-brand'

describe('Valhala DOM brand', () => {
  it('cambia la interfaz pero no los mensajes ni el código', async () => {
    document.body.innerHTML = `
      <h1 title="Open Hermes">Welcome to Hermes</h1>
      <div data-role="assistant">I am built on Hermes</div>
      <pre>hermes --help  # Hermes</pre>
      <code>hermes gateway status</code>
      <input placeholder="Ask Hermes" />`
    installDomBrand()
    const p = document.createElement('p')
    p.textContent = 'Hermes is offline'
    document.body.appendChild(p)
    await new Promise(r => setTimeout(r, 0))

    expect(document.querySelector('h1')?.textContent).toBe('Welcome to Valhala AI')
    expect(document.querySelector('h1')?.getAttribute('title')).toBe('Open Valhala AI')
    expect(p.textContent).toBe('Valhala AI is offline')
    expect(document.querySelector('[data-role="assistant"]')?.textContent).toBe('I am built on Hermes')
    expect(document.querySelector('pre')?.textContent).toContain('# Hermes')
    expect(document.querySelector('code')?.textContent).toBe('valhala gateway status')
    expect(document.querySelector('input')?.getAttribute('placeholder')).toBe('Ask Hermes')
  })
  it('traduce una frase fija dibujada antes de que cargara el español', async () => {
    setRuntimeI18nLocale('en')
    const span = document.createElement('span')
    span.textContent = 'This device'
    document.body.appendChild(span)
    await new Promise(r => setTimeout(r, 0))
    expect(span.textContent).toBe('This device')

    setRuntimeI18nLocale('es')

    expect(span.textContent).toBe('Este equipo')
  })
})
