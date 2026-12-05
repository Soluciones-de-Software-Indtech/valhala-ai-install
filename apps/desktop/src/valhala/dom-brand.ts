// Valhala AI — capa de marca sobre el DOM.
//
// Upstream tiene miles de textos con "Hermes" escritos en el código (no solo en
// i18n). Editarlos uno a uno rompería cada merge con Nous; en su lugar esta capa
// reescribe la marca en el texto VISIBLE de la interfaz (nodos de texto y los
// atributos title / aria-label / placeholder / alt).
//
// Nunca toca contenido del usuario ni del agente: mensajes del chat, editores,
// campos de texto, código y terminal quedan exactamente como vienen.

import { getRuntimeI18nLocale, subscribeRuntimeI18nLocale } from '@/i18n/runtime'

import { brandCommands, brandText, localizeFixed } from './brand'

// En bloques de código de la interfaz (no del chat) solo se cambian los comandos sugeridos.
const CODE_SELECTOR = 'pre,code'

const SKIP_SELECTOR = [
  '[data-role="assistant"]',
  '[data-role="user"]',
  '[data-message-id]',
  '[contenteditable]',
  'textarea',
  'input',
  '.xterm',
  '.monaco-editor',
  '.cm-editor',
  '[data-valhala-brand="off"]'
].join(',')

const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'] as const

function skipped(el: Element | null): boolean {
  return !!el?.closest(SKIP_SELECTOR)
}

const fix = (value: string) => localizeFixed(brandText(value), getRuntimeI18nLocale())

function fixText(node: Text) {
  const value = node.nodeValue

  if (value && !skipped(node.parentElement)) {
    const next = node.parentElement?.closest(CODE_SELECTOR) ? brandCommands(value) : fix(value)

    if (next !== value) {
      node.nodeValue = next
    }
  }
}

function fixAttrs(el: Element) {
  for (const attr of ATTRS) {
    const value = el.getAttribute(attr)

    if (value && !skipped(el)) {
      const next = fix(value)

      if (next !== value) {
        el.setAttribute(attr, next)
      }
    }
  }
}

function sweep(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    fixText(root as Text)

    return
  }

  if (!(root instanceof Element) || skipped(root)) {
    return
  }

  fixAttrs(root)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)

  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) {
      fixText(n as Text)
    } else {
      fixAttrs(n as Element)
    }
  }
}

let installed = false

/** Instala la capa una vez por ventana. */
export function installDomBrand(target: Document = document) {
  if (installed || typeof MutationObserver === 'undefined') {
    return
  }

  installed = true

  const fixTitle = () => {
    if (target.title.includes('Hermes')) {
      target.title = brandText(target.title)
    }
  }

  new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'characterData') {
        fixText(r.target as Text)
      } else if (r.type === 'attributes') {
        fixAttrs(r.target as Element)
      } else {
        r.addedNodes.forEach(sweep)
      }
    }

    fixTitle()
  }).observe(target.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS]
  })

  if (target.body) {
    sweep(target.body)
  }

  // A text React drew before the locale loaded never mutates again: sweep it once the locale lands.
  subscribeRuntimeI18nLocale(() => {
    if (target.body) {
      sweep(target.body)
    }
  })

  fixTitle()
}
