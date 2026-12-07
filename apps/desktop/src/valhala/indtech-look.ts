// Valhala AI by Indtech — el aspecto de la plantilla de presentaciones de Indtech sobre la pantalla nueva.
//
// La pantalla nueva de Nous pinta sus paneles oscuros mezclando negro con su azul; Indtech usa paneles
// en su azul marino (#142850), como la portada de sus presentaciones. Aquí se reescriben esas
// superficies, el acento en modo oscuro, las letras y el fondo "ascend", que pasa a ser la red de
// nodos de la plantilla. Todo va en el CSS del tema (theme.ts), que se inyecta después del CSS de la
// app, así que gana sin tocar los archivos de Nous.

import redDark from './art/indtech-red-dark.avif'
import redLight from './art/indtech-red-light.avif'
// Carlito: gemela libre de Calibri (SIL OFL 1.1, licencia en ./fonts/Carlito-OFL.txt), de google/fonts.
import carlitoBold from './fonts/Carlito-Bold.ttf'
import carlitoBoldItalic from './fonts/Carlito-BoldItalic.ttf'
import carlitoItalic from './fonts/Carlito-Italic.ttf'
import carlitoRegular from './fonts/Carlito-Regular.ttf'

/** El fondo con que arranca un perfil nuevo: la red de nodos de Indtech (Nous arranca sin fondo). */
export const DEFAULT_ARTWORK = 'ascend' as const

const DARK = `:root.dark[data-shell='portal']:not([data-custom-skin])`
const LIGHT = `:root[data-shell='portal']:not(.dark):not([data-custom-skin])`

const carlito = (src: string, weight: number, style: string) => `
  @font-face {
    font-family: 'Carlito';
    font-style: ${style};
    font-weight: ${weight};
    font-display: swap;
    src: url('${src}') format('truetype');
  }`

export const INDTECH_CSS = `
  ${carlito(carlitoRegular, 400, 'normal')}
  ${carlito(carlitoItalic, 400, 'italic')}
  ${carlito(carlitoBold, 700, 'normal')}
  ${carlito(carlitoBoldItalic, 700, 'italic')}
  /* Letras: Calibri, la de la plantilla, si el equipo la tiene; si no, Carlito, su gemela libre (mismas
     medidas), que va dentro de la app. */
  :root[data-shell='portal'] {
    --portal-font-display: var(--dt-font-chosen, 'Calibri'), 'Carlito', 'Mona Sans', var(--dt-font-sans);
    --portal-font-body: var(--dt-font-chosen, 'Calibri'), 'Carlito', 'Mona Sans', var(--dt-font-sans);
  }

  /* Nombre de la barra: "Valhala AI" y debajo "BY INDTECH" espaciado, como el logo de Indtech. */
  :root[data-shell='portal'] .valhala-nav-brand {
    display: flex;
    flex-direction: column;
    line-height: 1.05;
  }
  :root[data-shell='portal'] .valhala-nav-by {
    font-family: var(--portal-font-body);
    font-size: 0.5625rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    opacity: 0.7;
    text-transform: uppercase;
  }

  /* Modo oscuro: paneles en el azul marino de Indtech en vez de negro. Nous arma sus paneles
     (lista de chats, cajón de escribir, tarjetas) mezclando negro con su azul; aquí ese "negro" pasa
     a ser un marino profundo, así todas esas mezclas salen marino. Las máscaras solo usan la
     transparencia, no el color, así que no cambian. */
  ${DARK} {
    --portal-raw-black: #071230;
    --portal-artwork-ground-vanilla: #142850;
    --portal-artwork-ground-wing: #142850;
    --portal-artwork-ground-photo: #142850;
    --portal-artwork-ground-karborn: #142850;
    --portal-surface-stage-veil: rgb(15 32 66 / 0.82);
    --portal-surface-stage-veil-conversation: rgb(15 32 66 / 0.93);
    --portal-surface-stage: #10234a;
    --portal-sidebar-background: #0f2042;
    --portal-page-background: #11254c;
    --portal-surface-collection: rgb(10 24 52 / 0.55);
    --portal-surface-card: rgb(10 24 52 / 0.55);
    --portal-settings-card: rgb(10 24 52 / 0.6);
    --portal-surface-chrome: rgb(255 255 255 / 0.06);
    --portal-surface-chrome-hover: rgb(255 255 255 / 0.1);
    --portal-surface-chrome-pressed: rgb(255 255 255 / 0.14);
  }

  /* Acento en modo oscuro: el azul claro de Indtech con letra marino (el marino no se ve sobre marino).
     Si la persona eligió otro color en "Hazlo tuyo", manda su elección. */
  ${DARK}:not([data-portal-accent]) {
    --portal-raw-accent: #bed2eb;
    --portal-raw-accent-on: #142850;
    --portal-raw-accent-ink-dark: #bed2eb;
  }

  /* Fondo "ascend" = la red de nodos de la plantilla: marino con nodos arriba a la derecha en oscuro,
     blanco con nodos grises abajo a la izquierda en claro. Imagen plana, sin las mezclas de la foto
     de Nous. Coordenadas en el marco de 1270x870 de portal-artwork.css. */
  ${DARK}[data-artwork-dark='ascend'] {
    --portal-surface-canvas: #142850;
    --artwork-image: url('${redDark}');
    --artwork-image-blend: normal;
    --artwork-over: linear-gradient(transparent);
    --artwork-over-blend: normal;
    --artwork-x: -175;
    --artwork-y: 0;
    --artwork-w: 1445;
    --artwork-h: 870;
    --artwork-shift: 0;
    --artwork-repeat: no-repeat;
  }
  ${LIGHT}[data-artwork-light='ascend'] {
    --portal-surface-canvas: #ffffff;
    --artwork-image: url('${redLight}');
    --artwork-image-blend: normal;
    --artwork-over: linear-gradient(transparent);
    --artwork-over-blend: normal;
    --artwork-x: 0;
    --artwork-y: 0;
    --artwork-w: 1445;
    --artwork-h: 870;
    --artwork-shift: 0;
    --artwork-repeat: no-repeat;
  }
`
