import { afterEach, describe, expect, it } from 'vitest'

import { TRANSLATIONS } from '@/i18n'
import { registerAppLocale, resetAppLocaleRegistry, resolveTranslations } from '@/i18n/registry'

import { VALHALA_ES } from './i18n-es'

/** Walks a dotted key; upstream also has keys that contain dots (`actions['composer.dictate']`). */
function leaf(tree: unknown, key: string): unknown {
  if (typeof tree !== 'object' || tree === null) {
    return key ? undefined : tree
  }

  const node = tree as Record<string, unknown>

  if (key in node) {
    return node[key]
  }

  const parts = key.split('.')

  for (let i = 1; i < parts.length; i++) {
    const head = parts.slice(0, i).join('.')

    if (head in node) {
      const found = leaf(node[head], parts.slice(i).join('.'))

      if (found !== undefined) {
        return found
      }
    }
  }

  return undefined
}

describe('Valhala AI Spanish pack', () => {
  afterEach(() => resetAppLocaleRegistry())

  it('only names keys that still exist upstream as text', () => {
    const stale = Object.keys(VALHALA_ES).filter(key => typeof leaf(TRANSLATIONS.en, key) !== 'string')

    expect(stale).toEqual([])
  })

  it('fills the Spanish catalog without touching English', () => {
    registerAppLocale('es', { translations: VALHALA_ES })

    expect(leaf(resolveTranslations('es', 'classic'), 'catalog.install')).toBe('Instalar')
    expect(leaf(resolveTranslations('es', 'redesign'), 'settings.config.alwaysExternalLinksTitle')).toBe(
      'Abrir siempre los enlaces en el navegador externo'
    )
    expect(leaf(resolveTranslations('es', 'redesign'), 'keybinds.actions.composer.dictate')).toBe(
      'Iniciar / detener dictado'
    )
    expect(leaf(resolveTranslations('en', 'redesign'), 'catalog.install')).toBe('Install')
  })
})
