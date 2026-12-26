// Valhala AI by Indtech — tema visual por defecto.
//
// El shell rediseñado solo pinta el arte de fondo con el skin "portal"
// (portal-artwork.css lo condiciona a :not([data-custom-skin])), así que
// Valhala no es un skin aparte: reemplaza la paleta del skin portal y conserva
// su nombre interno. presets.ts solo importa este objeto (una línea).
// Los primitivos de marca del rediseño (azul, navy) se ajustan en theme.css.

import { portalTheme } from '@/themes/portal'
import type { DesktopTheme } from '@/themes/types'

import { INDTECH_CSS } from './indtech-look'
import { WINTER_CSS } from './winter-look'

// Paleta de Indtech, tomada de su plantilla de presentaciones: azul marino #142850, pizarra #3a4a63,
// azul medio #6482aa, azul claro #bed2eb, gris azulado #e8edf5 y blanco.
const NAVY = '#142850'
const LIGHT_BLUE = '#bed2eb'
const PALE = '#e8edf5'

export const valhalaPortalTheme: DesktopTheme = {
  ...portalTheme,
  label: 'Valhala',
  description: 'Azul marino, azul claro y blanco de Indtech',
  colors: {
    background: '#f6f8fc',
    foreground: NAVY,
    card: '#ffffff',
    cardForeground: NAVY,
    muted: PALE,
    mutedForeground: '#4c5d7c',
    popover: '#ffffff',
    popoverForeground: NAVY,
    primary: NAVY,
    primaryForeground: '#ffffff',
    secondary: PALE,
    secondaryForeground: NAVY,
    accent: PALE,
    accentForeground: NAVY,
    border: '#d5dfec',
    input: LIGHT_BLUE,
    ring: '#6482aa',
    destructive: '#b3293d',
    destructiveForeground: '#ffffff',
    sidebarBackground: PALE,
    sidebarBorder: '#d5dfec',
    userBubble: PALE,
    userBubbleBorder: LIGHT_BLUE
  },
  darkColors: {
    background: NAVY,
    foreground: '#f4f7fb',
    card: '#1a3262',
    cardForeground: '#f4f7fb',
    muted: '#1c3463',
    mutedForeground: LIGHT_BLUE,
    popover: '#172e5a',
    popoverForeground: '#f4f7fb',
    primary: LIGHT_BLUE,
    primaryForeground: NAVY,
    secondary: '#1c3463',
    secondaryForeground: PALE,
    accent: '#22396a',
    accentForeground: '#ffffff',
    border: '#2c4677',
    input: '#3a5283',
    ring: '#6482aa',
    destructive: '#f0949e',
    destructiveForeground: NAVY,
    sidebarBackground: '#0f2042',
    sidebarBorder: '#22396a',
    userBubble: '#1c3463',
    userBubbleBorder: '#2c4677'
  },
  // Letra de la plantilla de Indtech: Calibri si el equipo la tiene; si no, Carlito, que va dentro de la app
  // (indtech-look.ts). Detrás quedan las de Nous para lo que Calibri no trae (tailandés, emojis).
  typography: {
    ...portalTheme.typography,
    fontSans: `"Calibri", "Carlito", ${portalTheme.typography?.fontSans ?? 'system-ui, sans-serif'}`
  },
  customCSS: `
    :root {
      --ui-bg-chrome: var(--theme-background-seed);
      --ui-bg-elevated: var(--theme-elevated-seed);
      --portal-skin-window: #eef2f8;
    }
    :root.dark {
      --portal-skin-window: #0f2042;
    }
${INDTECH_CSS}
${WINTER_CSS}
  `
}

/** Modo de color de un perfil nuevo: Valhala es una marca oscura. */
export const DEFAULT_THEME_MODE = 'dark' as const

/** Layout: el menú global arranca abierto, con el nombre de cada opción, como el menú de la
 *  pantalla clásica. Se recoge a íconos arrastrando su borde. */
export const GLOBAL_NAV_COLLAPSED_DEFAULT = false
