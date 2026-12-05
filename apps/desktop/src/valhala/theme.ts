// Valhala AI — tema visual por defecto.
//
// El shell rediseñado solo pinta el arte de fondo con el skin "portal"
// (portal-artwork.css lo condiciona a :not([data-custom-skin])), así que
// Valhala no es un skin aparte: reemplaza la paleta del skin portal y conserva
// su nombre interno. presets.ts solo importa este objeto (una línea).
// Los primitivos de marca del rediseño (azul, navy) se ajustan en theme.css.

import { portalTheme } from '@/themes/portal'
import type { DesktopTheme } from '@/themes/types'

// Paleta de la V alada: negro azulado, navy Asgard, acero y cyan de los filos.
export const valhalaPortalTheme: DesktopTheme = {
  ...portalTheme,
  label: 'Valhala',
  description: 'Negro, navy y cyan de la V alada (Indtech)',
  colors: {
    background: '#f1f4f8',
    foreground: '#0b1220',
    card: '#fafbfd',
    cardForeground: '#0b1220',
    muted: '#e6ebf2',
    mutedForeground: '#526073',
    popover: '#fafbfd',
    popoverForeground: '#0b1220',
    primary: '#0e5fbf',
    primaryForeground: '#ffffff',
    secondary: '#e3e9f1',
    secondaryForeground: '#1c2738',
    accent: '#e6ebf2',
    accentForeground: '#0b1220',
    border: '#d3dbe6',
    input: '#bcc7d6',
    ring: '#0e5fbf',
    destructive: '#b3293d',
    destructiveForeground: '#ffffff',
    sidebarBackground: '#eaeff5',
    sidebarBorder: '#d3dbe6',
    userBubble: '#e3e9f1',
    userBubbleBorder: '#d3dbe6'
  },
  darkColors: {
    background: '#05070d',
    foreground: '#eef2f7',
    card: '#0e1422',
    cardForeground: '#eef2f7',
    muted: '#141b2b',
    mutedForeground: '#9aa6b8',
    popover: '#0a0f1a',
    popoverForeground: '#eef2f7',
    primary: '#2ab6e6',
    primaryForeground: '#04121a',
    secondary: '#172033',
    secondaryForeground: '#eef2f7',
    accent: '#1a2438',
    accentForeground: '#eef2f7',
    border: '#1f2a3d',
    input: '#2a3850',
    ring: '#2ab6e6',
    destructive: '#f0949e',
    destructiveForeground: '#0e0e10',
    sidebarBackground: '#070a12',
    sidebarBorder: '#121a2a',
    userBubble: '#0f1a2e',
    userBubbleBorder: '#1a2a44'
  },
  customCSS: `
    :root {
      --ui-bg-chrome: var(--theme-background-seed);
      --ui-bg-elevated: var(--theme-elevated-seed);
      --portal-skin-window: #e9eef4;
    }
    :root.dark {
      --portal-skin-window: #060912;
    }
  `
}

/** Modo de color de un perfil nuevo: Valhala es una marca oscura. */
export const DEFAULT_THEME_MODE = 'dark' as const

/** Layout: el menú global arranca como franja de íconos (patrón Teams/Slack), así la pantalla
 *  queda en tres zonas claras —íconos, lista de chats, conversación— sin repetir "Chats". */
export const GLOBAL_NAV_COLLAPSED_DEFAULT = true
