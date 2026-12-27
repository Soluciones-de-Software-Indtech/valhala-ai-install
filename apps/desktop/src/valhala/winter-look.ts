// Valhala AI by Indtech — el CSS del adorno de temporada (el DOM está en winter.tsx).
//
// Los copos no son elementos: cada capa es un solo div cuyo fondo repite un mosaico de 440 px con
// manchas redondas. Caer es mover ese div 440 px hacia abajo, justo un mosaico, así que el bucle
// cierra sin salto y cuesta un transform, no cientos de nodos. Dentro va otro div que se mece de
// lado a lado: dos transforms separados porque un elemento solo admite uno.

const TILE = 440

/**
 * Las manchas de una capa. El azar es con semilla fija para que cada compilación dé el mismo
 * resultado (una captura de prueba no debe cambiar sola).
 */
function flakes(count: number, seed: number, minR: number, maxR: number, minA: number, maxA: number): string {
  let s = seed

  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648

    return s / 2147483648
  }

  const between = (lo: number, hi: number) => lo + rnd() * (hi - lo)

  return Array.from({ length: count }, () => {
    const x = Math.round(rnd() * TILE)
    const y = Math.round(rnd() * TILE)
    const r = between(minR, maxR).toFixed(1)
    const a = between(minA, maxA).toFixed(2)

    return `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(var(--valhala-snow-rgb), ${a}) 0 55%, rgba(var(--valhala-snow-rgb), 0) 100%)`
  }).join(', ')
}

export const WINTER_CSS = `
  /* Capa de temporada: fija sobre toda la ventana, por debajo de diálogos (z-50) y sin recibir
     clics, para que nunca estorbe. */
  .valhala-winter {
    position: fixed;
    inset: 0;
    z-index: 45;
    overflow: hidden;
    pointer-events: none;
    /* Copos blancos sobre el azul oscuro; en modo claro, azul marino tenue, que sobre el fondo
       pálido de la plantilla sí se ve. */
    --valhala-snow-rgb: 255, 255, 255;
    /* El suelo va aparte de los copos: en modo claro no puede ser azul marino (se vería como una
       mancha de tinta), sino un azul pálido que sí lee como nieve sobre el fondo de la plantilla. */
    --valhala-floor-rgb: 255, 255, 255;
    --valhala-floor-back-top: 0.16;
    --valhala-floor-back-bottom: 0.04;
    --valhala-floor-front-top: 0.42;
    --valhala-floor-front-bottom: 0.1;
  }
  :root:not(.dark) .valhala-winter {
    --valhala-snow-rgb: 24, 48, 92;
    --valhala-floor-rgb: 150, 178, 216;
    --valhala-floor-back-top: 0.38;
    --valhala-floor-back-bottom: 0.1;
    --valhala-floor-front-top: 0.7;
    --valhala-floor-front-bottom: 0.2;
  }

  .valhala-snow {
    position: absolute;
    left: 0;
    right: 0;
    top: -${TILE}px;
    height: calc(100% + ${TILE}px);
    will-change: transform;
    animation: valhala-snow-fall linear infinite;
  }
  .valhala-snow-drift {
    position: absolute;
    inset: 0 -40px;
    background-repeat: repeat;
    background-size: ${TILE}px ${TILE}px;
    will-change: transform;
    animation: valhala-snow-drift ease-in-out infinite alternate;
  }

  /* Tres capas: las de atrás, pequeñas, pálidas y lentas; la de adelante, grande y rápida.
     Pocos copos a propósito: con el mosaico repitiéndose, lo que aquí parecen 13 son más de cien
     en pantalla, y de más se vuelve ruido encima del texto. */
  .valhala-snow-far { animation-duration: 27s; }
  .valhala-snow-far .valhala-snow-drift {
    --valhala-sway: 14px;
    animation-duration: 9s;
    background-image: ${flakes(13, 20261225, 0.8, 1.5, 0.2, 0.38)};
  }
  .valhala-snow-mid { animation-duration: 18s; }
  .valhala-snow-mid .valhala-snow-drift {
    --valhala-sway: 20px;
    animation-duration: 7s;
    background-image: ${flakes(9, 777001, 1.4, 2.3, 0.3, 0.55)};
  }
  .valhala-snow-near { animation-duration: 12s; }
  .valhala-snow-near .valhala-snow-drift {
    --valhala-sway: 28px;
    animation-duration: 5.5s;
    background-image: ${flakes(5, 31337, 2.3, 3.5, 0.45, 0.75)};
  }
  :root:not(.dark) .valhala-snow-far .valhala-snow-drift,
  :root:not(.dark) .valhala-snow-mid .valhala-snow-drift,
  :root:not(.dark) .valhala-snow-near .valhala-snow-drift { opacity: 0.6; }

  @keyframes valhala-snow-fall {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(0, ${TILE}px, 0); }
  }
  @keyframes valhala-snow-drift {
    from { transform: translate3d(calc(var(--valhala-sway) * -1), 0, 0); }
    to { transform: translate3d(var(--valhala-sway), 0, 0); }
  }

  /* El suelo nevado: dos lomos pegados al borde inferior. No se mueve (la nieve acumulada no se
     mueve) y por eso sobrevive a "reducir movimiento". */
  .valhala-snow-floor {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 150px;
  }
  .valhala-snow-floor stop { stop-color: rgb(var(--valhala-floor-rgb)); }
  .valhala-snow-floor-back .valhala-snow-floor-top { stop-opacity: var(--valhala-floor-back-top); }
  .valhala-snow-floor-back .valhala-snow-floor-bottom { stop-opacity: var(--valhala-floor-back-bottom); }
  .valhala-snow-floor-front .valhala-snow-floor-top { stop-opacity: var(--valhala-floor-front-top); }
  .valhala-snow-floor-front .valhala-snow-floor-bottom { stop-opacity: var(--valhala-floor-front-bottom); }

  /* El muñeco: abajo a la derecha, despejando la barra de estado. */
  .valhala-snowman {
    position: absolute;
    right: 2rem;
    bottom: 2.75rem;
    width: 96px;
    height: auto;
    overflow: visible;
  }
  .valhala-snowman-shadow { fill: rgba(20, 40, 80, 0.13); }
  .valhala-snowman-snow {
    fill: #f7fafe;
    stroke: rgba(20, 40, 80, 0.16);
    stroke-width: 1.2;
  }
  .valhala-snowman-coal { fill: #1b2540; }
  .valhala-snowman-nose { fill: #e8833a; }
  .valhala-snowman-twig {
    fill: none;
    stroke: #6b4a2f;
    stroke-width: 2.4;
    stroke-linecap: round;
  }
  /* Sombrero y bufanda en los azules de la plantilla de Indtech. */
  .valhala-snowman-hat { fill: #142850; }
  .valhala-snowman-hat-band { fill: #bed2eb; }
  .valhala-snowman-scarf { fill: #6482aa; }
  .valhala-snowman-scarf-band { fill: #bed2eb; }

  .valhala-snowman-body {
    animation: valhala-snowman-bob 3.6s ease-in-out infinite alternate;
  }
  .valhala-snowman-arm {
    transform-box: view-box;
    transform-origin: 83px 78px;
    animation: valhala-snowman-wave 1.4s ease-in-out infinite alternate;
  }
  .valhala-snowman-eyes {
    transform-box: fill-box;
    transform-origin: center;
    animation: valhala-snowman-blink 5.2s ease-in-out infinite;
  }
  @keyframes valhala-snowman-bob {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(0, -5px, 0); }
  }
  @keyframes valhala-snowman-wave {
    from { transform: rotate(-5deg); }
    to { transform: rotate(22deg); }
  }
  @keyframes valhala-snowman-blink {
    0%, 92%, 100% { transform: scaleY(1); }
    96% { transform: scaleY(0.1); }
  }

  /* Con "reducir movimiento" activado la nieve se va del todo (un adorno no justifica movimiento
     constante a quien lo pidió apagado) y el muñeco se queda quieto, pero se queda. */
  @media (prefers-reduced-motion: reduce) {
    .valhala-snow { display: none; }
    .valhala-snowman-body,
    .valhala-snowman-arm,
    .valhala-snowman-eyes { animation: none; }
  }
`
