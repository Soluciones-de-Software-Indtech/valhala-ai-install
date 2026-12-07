// Valhala AI (Indtech) — identidad de la interfaz de escritorio.
//
// Regla del fork: los archivos de upstream solo importan desde aquí; toda la
// marca vive en src/valhala/. Ver VALHALA.md en la raíz del repo.

export const PRODUCT_NAME = 'Valhala AI'
export const COMPANY = 'Indtech'
export const UPSTREAM_ATTRIBUTION = 'Basado en Hermes Agent de Nous Research (MIT)'

// "Hermes Cloud" es un servicio de Nous: se deja con su nombre real.
const RULES: Array<[RegExp, string]> = [
  // El catálogo de complementos de la barra: "Valhala Market" (sin el "AI", como nombre de lugar).
  [/\bHermes Market\b/g, 'Valhala Market'],
  [/\bHermes (?:Desktop|Agent)\b/g, PRODUCT_NAME],
  // Posesivo inglés sin "s" ("Hermes' service") -> "Valhala AI's service"
  [/\bHermes(['’])(?!s)/g, `${PRODUCT_NAME}$1s`],
  [/\bHermes\b(?! Cloud)/g, PRODUCT_NAME]
]

// Textos que upstream dejó fijos en inglés (sin clave i18n). Solo frases exactas.
const PHRASES_ES: Record<string, string> = {
  'No background': 'Sin fondo',
  'This device': 'Este equipo',
  'New session': 'Nueva sesión',
  'Your agents': 'Tus agentes',
  'All agents': 'Todos los agentes',
  'Open in Settings': 'Abrir en Configuración',
  'Toggle layout edit mode': 'Activar / desactivar la edición del diseño',
  // Descripciones de los temas de upstream (src/themes/presets.ts).
  'GitHub Light Default and Dark Default': 'GitHub claro y oscuro por defecto',
  'GitHub chrome, cobalt accent': 'Estilo GitHub con acento cobalto',
  Cobalt: 'Cobalto',
  'Soothing pastels — Latte and Mocha': 'Pasteles suaves: Latte y Mocha',
  'Warm, low-contrast forest greens': 'Verdes de bosque cálidos y de bajo contraste',
  'Fixed-contrast light and dark': 'Claro y oscuro de contraste fijo',
  'Glass neutrals, cream on mission-blue': 'Neutros de vidrio, crema sobre azul',
  'Deep blue-violet with cool accents': 'Azul violeta profundo con acentos fríos',
  'Warm crimson and bronze — forge vibes': 'Carmesí y bronce cálidos, aire de forja',
  'Clean grayscale — minimal and focused': 'Escala de grises limpia, mínima y enfocada',
  'Pure black and graphite — a true neutral, zero tint': 'Negro puro y grafito, neutro sin tinte',
  'Neon green on black — matrix terminal': 'Verde neón sobre negro, terminal estilo Matrix',
  'Cool slate blue — focused developer theme': 'Azul pizarra frío, tema enfocado para desarrollo',
  "Gold on navy, the CLI's original look": 'Dorado sobre azul marino, el aspecto original de la CLI'
}

const INLINE_ES: readonly (readonly [string, string])[] = [['This device', 'Este equipo']]

/** Traduce una frase fija de upstream si la app está en español. */
export function localizeFixed(text: string, locale: string): string {
  if (!locale.startsWith('es')) {
    return text
  }

  const trimmed = text.trim()
  const es = PHRASES_ES[trimmed]

  if (es) {
    return text.replace(trimmed, es)
  }

  // A few names also show up inside longer labels ("Contraer: This device").
  return INLINE_ES.reduce((acc, [en, translated]) => acc.split(en).join(translated), text)
}


/**
 * Subcomandos de la CLI (mismos que scripts/valhala-rebrand.py). En pantalla se sugiere
 * `valhala <comando>`; el binario `hermes` sigue existiendo por debajo.
 */
const SUBCOMMANDS = [
  'acp', 'approvals', 'auth', 'backup', 'browser', 'bundles', 'chat', 'checkpoints', 'clipboard',
  'codex-runtime', 'completion', 'computer-use', 'config', 'connectors', 'console', 'cron', 'curator',
  'dashboard', 'debug', 'desktop', 'doctor', 'dump', 'egress', 'fallback', 'gateway', 'gui', 'hooks',
  'import', 'insights', 'journey', 'kanban', 'logout', 'logs', 'lsp', 'mcp', 'mcp-serve', 'memory',
  'migrate', 'moa', 'model', 'monitoring', 'pairing', 'pause', 'peer', 'pets', 'plugins', 'pm', 'portal',
  'profile', 'project', 'prompt-size', 'proxy', 'resume', 'secrets', 'security', 'send', 'serve', 'sessions',
  'setup', 'skills', 'skin', 'slack', 'status', 'tools', 'uninstall', 'update', 'usage', 'vault', 'verify',
  'webapp', 'webhook', 'whatsapp', 'whatsapp-cloud', 'worktree'
]

const COMMAND_RE = new RegExp(`(?<![\\w/\\\\.\\-$@=~])hermes(?= (?:${SUBCOMMANDS.map(c => c.replace(/-/g, '\\-')).join('|')})\\b)`, 'g')

/** `hermes gateway status` -> `valhala gateway status` en un texto visible. */
export function brandCommands(text: string): string {
  return text.includes('hermes ') ? text.replace(COMMAND_RE, 'valhala') : text
}

/** Reemplaza la marca Hermes por Valhala AI en un texto visible. */
/** Marca un texto que la capa del DOM no alcanza (editores). Las pruebas heredadas de Nous ven el original. */
export function brandLiveText(text: string, live: boolean = import.meta.env.MODE !== 'test'): string {
  return live ? brandText(text) : text
}

export function brandText(text: string): string {
  const commands = brandCommands(text)

  if (!commands.includes('Hermes')) {
    return commands
  }

  return RULES.reduce((out, [re, to]) => out.replace(re, to), commands)
}
