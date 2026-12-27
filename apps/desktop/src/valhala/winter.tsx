// Valhala AI by Indtech — adorno de temporada: nieve cayendo y un muñeco de nieve con los colores
// de la plantilla de Indtech.
//
// Se enciende solo entre el 1 de diciembre y el 6 de enero (Reyes) y el resto del año no existe:
// el componente devuelve null y no pinta nada. El CSS vive en el tema (theme.ts), como el resto
// del aspecto Indtech, así que no se toca ningún archivo de Nous.
//
// Todo el movimiento usa transform y opacity, que resuelve la tarjeta gráfica, para no gastarle
// batería al equipo. Con "reducir movimiento" activado en el sistema la nieve desaparece y el
// muñeco se queda quieto.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/** Llave en localStorage para forzar el adorno: 'on' lo prende, 'off' lo apaga, ausente = por fecha. */
const OVERRIDE_KEY = 'valhala:winter'

/** Del 1 de diciembre al 6 de enero. */
export function isWinterSeason(now: Date = new Date()): boolean {
  const month = now.getMonth()

  return month === 11 || (month === 0 && now.getDate() <= 6)
}

/** Lo que manda: primero lo que el usuario forzó a mano, si no la fecha. */
export function winterEnabled(now: Date = new Date()): boolean {
  // En las pruebas heredadas de Nous nunca se pinta: cambiaría sus capturas.
  if (import.meta.env.MODE === 'test') {return false}

  try {
    const forced = globalThis.localStorage?.getItem(OVERRIDE_KEY)

    if (forced === 'on') {return true}

    if (forced === 'off') {return false}
  } catch {
    // Sin localStorage (ventana aislada), se decide por fecha.
  }

  return isWinterSeason(now)
}

/**
 * El suelo: dos lomos de nieve acumulada al pie de la ventana. Se estira a lo ancho
 * (preserveAspectRatio="none") para que sirva igual en una ventana angosta que en pantalla
 * completa; las curvas se achatan un poco al estirarse, que es justo como se ve un nevado.
 *
 * El relleno es un degradado vertical, claro arriba y casi transparente abajo: así el borde
 * superior brilla como nieve iluminada y la masa se funde con el fondo, en vez de verse como una
 * franja gris pegada. Los colores salen del CSS (theme.ts) para que cambien con el modo claro.
 */
function SnowFloor({ layer }: { layer: 'back' | 'front' }) {
  const gradientId = `valhala-snow-floor-grad-${layer}`

  return (
    <svg
      aria-hidden
      className={`valhala-snow-floor valhala-snow-floor-${layer}`}
      preserveAspectRatio="none"
      viewBox="0 0 1440 160"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop className="valhala-snow-floor-top" offset="0" />
          <stop className="valhala-snow-floor-bottom" offset="1" />
        </linearGradient>
      </defs>
      {layer === 'back' ? (
        <path
          d="M0 160 L0 96 C 130 72, 250 108, 390 88 C 530 68, 630 102, 780 82 C 930 62, 1050 96, 1190 80 C 1300 67, 1370 92, 1440 78 L1440 160 Z"
          fill={`url(#${gradientId})`}
        />
      ) : (
        /* El lomo de adelante sube en el extremo derecho a propósito: es donde está el muñeco, y
           así se le hunde la base en la nieve en vez de quedar flotando encima. */
        <path
          d="M0 160 L0 128 C 150 112, 290 134, 450 124 C 610 114, 700 136, 870 128 C 1010 121, 1120 138, 1200 120 C 1270 100, 1330 94, 1440 93 L1440 160 Z"
          fill={`url(#${gradientId})`}
        />
      )}
    </svg>
  )
}

function Snowman() {
  return (
    <svg className="valhala-snowman" viewBox="0 0 120 152" xmlns="http://www.w3.org/2000/svg">
      {/* Sombra en el suelo */}
      <ellipse className="valhala-snowman-shadow" cx="60" cy="144" rx="30" ry="5" />
      <g className="valhala-snowman-body">
        {/* Brazo izquierdo, quieto */}
        <g className="valhala-snowman-twig">
          <path d="M37 78 L13 64" />
          <path d="M22 70 L16 60" />
          <path d="M22 70 L13 72" />
        </g>
        {/* Brazo derecho, el que saluda */}
        <g className="valhala-snowman-twig valhala-snowman-arm">
          <path d="M83 78 L107 62" />
          <path d="M98 68 L104 58" />
          <path d="M98 68 L107 70" />
        </g>
        {/* Bolas de nieve */}
        <circle className="valhala-snowman-snow" cx="60" cy="116" r="28" />
        <circle className="valhala-snowman-snow" cx="60" cy="80" r="21" />
        <circle className="valhala-snowman-snow" cx="60" cy="45" r="16" />
        {/* Botones de carbón */}
        <circle className="valhala-snowman-coal" cx="60" cy="72" r="2.4" />
        <circle className="valhala-snowman-coal" cx="60" cy="82" r="2.4" />
        <circle className="valhala-snowman-coal" cx="60" cy="92" r="2.4" />
        {/* Bufanda en azul Indtech */}
        <path className="valhala-snowman-scarf" d="M45 59 q15 8 30 0 l2 7 q-17 9 -34 0 z" />
        <path className="valhala-snowman-scarf" d="M72 64 l9 2 -3 19 -8 -3 z" />
        <path className="valhala-snowman-scarf-band" d="M73 70 l8 2 -1 5 -8 -2 z" />
        {/* Ojos, parpadean */}
        <g className="valhala-snowman-eyes">
          <circle className="valhala-snowman-coal" cx="54" cy="42" r="2.2" />
          <circle className="valhala-snowman-coal" cx="66" cy="42" r="2.2" />
        </g>
        {/* Nariz de zanahoria */}
        <path className="valhala-snowman-nose" d="M60 46 L60 50 L77 48 z" />
        {/* Sonrisa */}
        <circle className="valhala-snowman-coal" cx="52" cy="52" r="1.3" />
        <circle className="valhala-snowman-coal" cx="56" cy="55" r="1.3" />
        <circle className="valhala-snowman-coal" cx="61" cy="56" r="1.3" />
        <circle className="valhala-snowman-coal" cx="66" cy="55" r="1.3" />
        <circle className="valhala-snowman-coal" cx="70" cy="52" r="1.3" />
        {/* Sombrero de copa, azul marino de la plantilla */}
        <rect className="valhala-snowman-hat" height="5" rx="2.5" width="46" x="37" y="28" />
        <rect className="valhala-snowman-hat" height="24" rx="2" width="29" x="45.5" y="5" />
        <rect className="valhala-snowman-hat-band" height="6" width="29" x="45.5" y="22" />
      </g>
    </svg>
  )
}

/**
 * Capa de temporada. Se cuelga de document.body con un portal para que quede fija sobre toda la
 * ventana sin importar desde dónde se monte, y con pointer-events: none nunca estorba un clic.
 */
export function ValhalaWinter() {
  const [on, setOn] = useState(() => winterEnabled())

  useEffect(() => {
    // Por si la app queda abierta cuando cambia el día (p. ej. la noche del 6 de enero).
    const id = globalThis.setInterval(() => setOn(winterEnabled()), 60 * 60 * 1000)

    return () => globalThis.clearInterval(id)
  }, [])

  if (!on || typeof document === 'undefined') {return null}

  return createPortal(
    <div aria-hidden className="valhala-winter" data-slot="valhala-winter">
      <div className="valhala-snow valhala-snow-far">
        <div className="valhala-snow-drift" />
      </div>
      <div className="valhala-snow valhala-snow-mid">
        <div className="valhala-snow-drift" />
      </div>
      <div className="valhala-snow valhala-snow-near">
        <div className="valhala-snow-drift" />
      </div>
      <SnowFloor layer="back" />
      <Snowman />
      <SnowFloor layer="front" />
    </div>,
    document.body
  )
}
