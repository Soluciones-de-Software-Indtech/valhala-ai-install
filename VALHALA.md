# Valhala AI — Indtech

**Valhala AI** es el harness agéntico de Indtech. Es una distribución de
[Hermes Agent](https://github.com/NousResearch/hermes-agent) de **Nous Research**, bajo licencia MIT.
El `LICENSE` original y la atribución se conservan siempre.

## Ramas

| Rama | Qué es |
|---|---|
| `upstream-main` | Espejo exacto de `upstream/main` (Nous). Aquí no se hacen commits. |
| `indtech` | Valhala AI = `upstream-main` + nuestros cambios. Es la rama de trabajo. |
| `main` | Igual a `indtech`. |

Este repositorio es **privado**. Lo que instalan los usuarios sale del repositorio **público**
`Soluciones-de-Software-Indtech/valhala-ai-install`, que solo recibe una foto del árbol de `indtech` por publicación
(sin historia de desarrollo). El instalador y `valhala update` siguen su rama `main`.

Publicar una versión (después de subir `indtech` y `main`):
```bash
scripts/valhala-publish.sh          # commit con el árbol de indtech encima del último publicado → main del repo público
```

Traer las mejoras de Nous:
```bash
git fetch upstream && git checkout upstream-main && git merge --ff-only upstream/main && git push origin upstream-main
git checkout indtech && git merge upstream-main
python3 scripts/valhala-rebrand.py --check   # ¿qué textos nuevos de Nous dicen "Hermes"?
python3 scripts/valhala-rebrand.py           # los pasa a "Valhala AI"
python3 scripts/valhala-fix-anchors.py       # repara anclas de la documentación que cambiaron con el rebrand
git push origin indtech && git push origin indtech:main
```
El remoto `upstream` tiene el push deshabilitado a propósito.

## Regla de oro de la marca

Toda la identidad vive en **`hermes_cli/valhala_brand.py`**: nombre, empresa, comando, persona por defecto y skin.
Los archivos de Hermes solo **importan** de ahí, con cambios de una o dos líneas, para que los merges con upstream
sean triviales. **No** se renombran módulos, rutas, variables de entorno ni identificadores internos
(`hermes_cli`, `HERMES_HOME`, `~/.hermes`): eso rompería cada merge.

Tampoco se tocan los encabezados de atribución hacia los proveedores (`X-Title`, `HTTP-Referer`) ni el mapeo
"Hermes Agent → Claude Code" de `agent/anthropic_adapter.py`, porque son identificadores de protocolo, no marca visible.

## Fase 1 — Marca (hecha)

- Skin por defecto **Valhala** (azul Asgard / cyan, banner VALHALA AI, valknut, spinner nórdico). El dorado de Hermes queda como skin `hermes`.
- Comando **`valhala`** (se mantiene `hermes` como alias) y `valhala --help` / `--version` con la marca.
- Persona por defecto en español: "Eres Valhala AI, la inteligencia artificial de Indtech…". Un `SOUL.md` personalizado
  (como el de Thor) **no se toca**. Uno que sigue igual al default de Hermes migra solo a Valhala.
- TUI: nombre, ícono ⛨ y mensajes de bienvenida y despedida.
- Nombre por defecto del bot de Telegram.

## Fase 1b — App de escritorio (hecha)

- **Ícono V alada** (metálica 3D, filos azules). Fuente: `apps/desktop/assets/brand/valhala-v-alada-source.png`
  (render de Qwen Image 2.1). Regenerar todos los tamaños:
  `cd apps/desktop && uv run --no-project --with pillow --with numpy python scripts/valhala-icons.py`
- **Identidad**: `product-identity.cjs` → "Valhala AI", appId `io.indtech.valhala-ai`, MSIX `Indtech.ValhalaAI`.
  Carpeta de datos propia (`~/Library/Application Support/Valhala AI`), separada del Hermes instalado.
  El comando de la CLI sigue siendo `hermes` (no se renombra).
- **Textos**: upstream tiene miles de "Hermes" escritos en código. No se editan: `src/valhala/dom-brand.ts`
  los cambia en el DOM visible (texto y title/aria-label/placeholder/alt). **Nunca** toca mensajes del chat
  (`data-role`), editores, campos ni código. "Hermes Cloud" (servicio de Nous) conserva su nombre.
  Las reglas están en `src/valhala/brand.ts`.
- Idioma: manda el del sistema (este Mac está en es-CO → español).

### Toolchain de la app de escritorio

Requiere Node ≥ 26 y pnpm 12.15.0 exacto (el Node 22 de `~/.local/bin` se usa para OpenMontage, no se toca):

```bash
brew install node                                    # Node 26 en /opt/homebrew/opt/node
/opt/homebrew/opt/node/bin/npm i -g --prefix ~/.valhala-tools pnpm@12.15.0
export PATH=$HOME/.valhala-tools/bin:/opt/homebrew/opt/node/bin:$PATH
pnpm install --frozen-lockfile                       # raíz del repo
cd apps/desktop && CSC_IDENTITY_AUTO_DISCOVERY=false pnpm run pack   # .app sin firmar
```

## Fase 2 — Tema visual (hecha)

- **Paleta Valhala** sobre el skin `portal` (el rediseño solo pinta el arte con ese skin, así que se
  reemplaza su paleta y conserva el nombre interno): `src/valhala/theme.ts`. Azul, cyan y navy de marca
  directamente en `src/app/redesign/tokens/raw.css` (comentados "Valhala AI"), validados por las pruebas
  de contraste de upstream. Modo oscuro por defecto en perfiles nuevos.
- **Arte nórdico** (Qwen Image 2.1): valquiria, ascenso por el Bifröst, salón del Valhala, Yggdrasil,
  Odín con la espada, trono con cuervos, luna sobre el fjord, ala grabada, panorámicas y runa.
  Fuentes en `apps/desktop/assets/brand/art/`; mismos nombres y tamaños que el arte de Nous:
  `uv run --no-project --with pillow python scripts/valhala-art.py [--import DIR]`
- Insignia de la barra lateral con la V (`src/valhala/nav-badge.tsx`) y frases fijas en inglés
  traducidas en la capa del DOM (`PHRASES_ES` en `src/valhala/brand.ts`).
- Pendiente: hoja de avatares de agentes (`agent-avatars-sheet.avif`), `sidebar-agent-crt.avif`
  y las variantes claras de los héroes de página.

## Desarrollo aislado de Thor

```bash
cd ~/Projects/valhala-ai && uv sync --frozen --python 3.14
HERMES_HOME=~/.valhala-dev .venv/bin/valhala
```
`~/.valhala-dev` es un home separado. Thor sigue en `~/.hermes` sin cambios.

## Fase 3 — Todo el texto dice Valhala AI (hecha)

- `scripts/valhala-rebrand.py` cambia "Hermes", "Hermes Agent" y "Hermes Desktop" por **Valhala AI** en la prosa de
  `agent/`, `gateway/`, `plugins/`, `tools/`, `hermes_cli/`, `locales/`, `ui-tui/`, `web/`, la app de escritorio,
  los instaladores y las pruebas. Respeta rutas (`Hermes.app`, `~/.hermes`), cadenas entre comillas que son valores,
  los nombres de modelo (`Hermes 3`, `Nous Hermes`), "Hermes Cloud" y las frases de la lista `KEEP`.
  Hay que correrlo después de **cada** merge de upstream; `--check` solo lista.
- La app de escritorio no se reescribe: su texto pasa por la capa `src/valhala/dom-brand.ts` y el paquete en español.
- El repositorio "oficial" para el actualizador y el instalador es el público
  `Soluciones-de-Software-Indtech/valhala-ai-install` (`REPO_SLUG` en `valhala_brand.py`). Mientras no publiquemos releases (`PUBLISHES_RELEASES = False`)
  el canal de actualización es `main`.
- Persona: `SOUL.md` dice "Valhala AI, built by Indtech". `default_soul.py` conserva el texto original de Hermes
  a propósito: con él se reconoce un SOUL sin personalizar para migrarlo a Valhala.
- Ícono ☤ → ⛨, copyright y "Acerca de" a nombre de Indtech, con la atribución a Nous Research (MIT).

### Pruebas

- La suite de upstream verifica la distribución de Nous (su repositorio, sus releases, su telemetría y el nombre
  `Hermes.app`). `tests/conftest.py` la corre con `VALHALA_UPSTREAM_DISTRIBUTION=1`, y solo ahí
  `valhala_brand.py` devuelve esos valores. La app real nunca define esa variable.
- `tests/hermes_cli/test_valhala_distribution.py` verifica la distribución propia (repositorio de Indtech, canal `main`, sin métricas a Nous)
  en un proceso aparte, sin la variable.
- Las pruebas que validan textos que Nous conserva están en `SKIP_FILES` del codemod.
- En este Mac fallan igual que en upstream puro unas 96 pruebas de entorno (`/private/var`, bash 3 sin `mapfile`,
  bloqueos de `state.db`, red local). No son de Valhala.

## Fase 4 — Servicios de Nous (hecha)

Se queda (es un **proveedor de IA**, igual que OpenAI o Anthropic): **Nous Portal**, "Cuenta y plan" y su texto legal
de facturación, el catálogo de modelos, el servicio de configuración del bot de Telegram y los espejos `hermes-assets`.

Se apaga en `apps/desktop/src/valhala/services.ts` y `valhala_brand.py`:

| Bandera | Qué oculta |
|---|---|
| `NOUS_TELEMETRY_OFFERED` / `SEND_TELEMETRY_TO_NOUS` | métricas compartidas hacia `*.nousresearch.com` |
| `HERMES_CLOUD_OFFERED` | agentes en Hermes Cloud y el modo de gateway en la nube |
| `NOUS_WEB_ACCESS_OFFERED` | acceso web a través del relay de Nous |

Firma de los instaladores (pendiente de certificados de Indtech):
- `VALHALA_MSIX_PUBLISHER`: sujeto del certificado de firma del MSIX fuera de la Store (por defecto `CN=Indtech, O=Indtech, C=CO`).
- `VALHALA_STORE_PUBLISHER`: el publisher que asigne Partner Center a Indtech.

## Fase 5 — Comando `valhala` y documentación (hecha)

- **Comando visible**: el codemod cambia `hermes <subcomando>` por `valhala <subcomando>` en textos, ayudas, docs y
  pruebas (`SUBCOMMANDS`, `COMMAND`; no toca rutas, variables ni `hermes -p …`). El binario `hermes` sigue existiendo
  y el instalador publica `valhala` a su lado (`EXTRA_COMMANDS` en `valhala_brand.py`, `_launchers.py`,
  `_install_repair.py`). `argparse` ya muestra `usage: valhala`. En la app, `brandCommands()` de
  `src/valhala/brand.ts` hace lo mismo dentro de `<code>`/`<pre>`.
- El texto que se arma en ejecución pasa por `visible_commands()` de `valhala_brand.py` (la misma regla y la
  misma lista `COMMAND_SUBCOMMANDS` que usa el codemod): `t()` de `agent/i18n.py`, los avisos de almacenamiento y
  `profile_cli_command()` de `hermes_constants.py` (`valhala ` sin perfil, `hermes -p NAME ` con perfil).
- **Seguridad**: como existe el comando `valhala`, todo lo que reconoce el programa por su nombre acepta los dos:
  reglas de comandos peligrosos (`approval/detection/patterns.py`, `config_set.py`), la guarda que impide que el
  agente apague su propio gateway (`cron/lifecycle_guard.py`), y los reconocedores de procesos
  (`gateway/status.py`, `gateway_runtime_service_identity.py`, `update_cmd_windows.py`, `holders.py`…).
  Si upstream agrega otro chequeo por nombre (`"hermes"`, `hermes.exe`), hay que sumarle `valhala`.
- Los comandos que se **ejecutan** (scripts de servicio, reinicios) siguen siendo `hermes`; sus pruebas están en
  `COMMAND_SKIP_FILES`.
- **Documentación** en `website/` (Docusaurus):
  - `website/docs/manual/`: manual de usuario en español, escrito a mano (el codemod no lo toca). Tiene su propio menú
    (`manual` en `sidebars.ts`).
  - El resto (≈440 páginas) es la referencia técnica de Hermes en inglés, con la marca pasada por el codemod
    (los instaladores y las incidencias apuntan al repo público: `DOCS_URLS`).
  - Atribución que se conserva: autores de skills ("Hermes Agent (Nous Research)"), plugins "Hermes Labs",
    testimonios reales de la comunidad de Hermes (`userStories.json`, en `SKIP_FILES`).
  - Compilar: `cd website && npm ci && DOCS_URL=https://… DOCS_BASE_URL=/ npm run build` → `website/build/`.
    Sin variables queda para GitHub Pages del repo público (`/valhala-ai-install/`).
  - Después del codemod: `python3 scripts/valhala-fix-anchors.py` (anclas `#hermes-…` que cambiaron de nombre).
- **Repo público**: `valhala-publish.sh` publica el árbol con `README.valhala.md` como `README.md` (el `README.md`
  de aquí es el de Nous y se deja intacto para no generar conflictos en los merges).

### Barra de la pantalla nueva

- Arranca abierta, con nombres (`GLOBAL_NAV_COLLAPSED_DEFAULT = false` en `src/valhala/theme.ts`).
- **Mensajería** (tras Conexiones) y **Bandeja de entrada** (tras Biblioteca, solo si el backend la ofrece)
  vuelven a la barra desde `src/valhala/rail.ts`; la pantalla nueva de Nous no les da botón.
- "Hermes Market" se muestra como "Valhala Market" (`brand.ts`).
- El texto guía del editor ("Dale una tarea a…") se marca con `brandLiveText`: la capa del DOM no toca editores.
- Las pruebas heredadas de Nous ven la barra y los textos originales (`import.meta.env.MODE === 'test'`).

## Thor corre Valhala (7-dic-2026)

- `~/.hermes/hermes-agent` se pasó al repo público con el instalador:
  `HERMES_REPO_URL=https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git bash install.sh --non-interactive`
  y luego `hermes gateway restart`. Datos, SOUL y configuración quedaron iguales (el instalador solo agregó los
  plugins por defecto `qqbot` y `weixin`, sin canal configurado).
- Respaldo previo y cómo volver: `~/Backups/hermes-thor-20261207-pre-valhala/RESTAURAR.md`.
- Al migrar una instalación de Nous, sus etiquetas `vX.Y.Z` apuntan a commits de Nous y la versión salía como
  `vgit.…`. Desde el 7-dic los instaladores (`install.sh` / `install.ps1`) traen las etiquetas del origen con
  `--force` cuando el origen no es Nous. En Thor se arregló a mano.
- Fallas que ya estaban antes del cambio: SMS (falta `SMS_WEBHOOK_URL`), Home Assistant (`homeassistant.local`
  no resuelve) y el MCP `kali_tools` (falta `mcp.server.fastmcp` en su venv).

## Fase 6 — Aspecto Indtech (7-dic-2026)

Tomado de la plantilla de presentaciones de Indtech (kickoff INGECONCRETO): logo del ojo, azul marino `#142850`,
pizarra `#3A4A63`, azul medio `#6482AA`, azul claro `#BED2EB`, pálido `#E8EDF5`, letra Calibri y la red de nodos.

- Icono y logo: `apps/desktop/scripts/valhala-icons.py` recorta el ojo de `assets/brand/indtech-logo-white.png`
  y lo pone blanco sobre un cuadro marino. Regenera todos los iconos (mac, Windows, appx, dmg, favicon y el logo
  de la barra). Volver a correrlo si cambia el logo.
- Barra lateral: "Valhala AI" y debajo "BY INDTECH" (`src/valhala/nav-badge.tsx`, `ValhalaNavBrand`).
- Colores: tema `portal` (se llama "Valhala") en `src/valhala/theme.ts` y `src/valhala/indtech-look.ts`; primitivos
  marinos en `src/app/redesign/tokens/raw.css`. En oscuro `--portal-raw-black` pasa a marino profundo para que los
  paneles de Nous (que mezclan negro) salgan marino.
- Fondo: el fondo "ascend" ahora es la red de nodos (`src/valhala/art/indtech-red-*.avif`) y es el de arranque de un
  perfil nuevo. Las imágenes de cabecera de páginas (`src/assets/page-hero-*.avif`) también son la red.
- Letra: Calibri si el equipo la tiene; si no, Carlito (gemela libre de Calibri, SIL OFL 1.1, de google/fonts), que va
  dentro de la app en `src/valhala/fonts/` con su licencia. Se usa en toda la app (tipografía del tema Valhala).
- Solo se ve con el tema "Valhala" (Configuración > Apariencia). Un perfil que ya eligió otro tema (p. ej. "slate")
  u otro fondo lo conserva.

## Fase 7 — Adorno de temporada (26-dic-2026)

Nieve cayendo y un muñeco de nieve con los colores de la plantilla, del 1 de diciembre al 6 de enero. El resto del
año el componente devuelve `null` y no pinta nada.

- `src/valhala/winter.tsx`: el muñeco en SVG y las tres capas de nieve. Se cuelga de `document.body` con un portal,
  así que queda fijo sobre toda la ventana sin importar desde dónde se monte, y con `pointer-events: none` nunca
  estorba un clic. `isWinterSeason()` manda; `localStorage` `valhala:winter` = `on`/`off` la fuerza a mano.
- `src/valhala/winter-look.ts`: el CSS. Los copos no son elementos: cada capa es un solo div cuyo fondo repite un
  mosaico de 440 px con manchas redondas, y caer es moverlo 440 px (justo un mosaico), así que el bucle cierra sin
  salto. Son 3 divs animados, no cientos de nodos, y solo se anima `transform`, que resuelve la tarjeta gráfica.
  Las posiciones salen de un azar con semilla fija, para que cada compilación dé lo mismo.
- En modo claro los copos pasan a azul marino tenue: blancos sobre el fondo pálido no se verían.
- Con «reducir movimiento» del sistema la nieve se va del todo y el muñeco se queda quieto.
- `z-index: 45`, debajo de los diálogos (z-50), para no tapar una ventana emergente.
- En las pruebas (`import.meta.env.MODE === 'test'`) nunca se pinta, para no alterar las capturas heredadas de Nous.
- Se monta desde `simplified-global-nav.tsx`, fuera del bloque del menú recogido, para que siga cayendo con el menú
  en íconos.

### Suelo de nieve (27-dic-2026)

Dos lomos de nieve acumulada al pie de la ventana (`SnowFloor` en `winter.tsx`), uno detrás del
muñeco y otro delante, para que se le hunda la base en la nieve en vez de quedar flotando. Se
estiran a lo ancho con `preserveAspectRatio="none"`, así que sirven igual en una ventana angosta
que en pantalla completa.

El relleno es un degradado vertical, claro arriba y casi transparente abajo: el borde superior lee
como nieve iluminada y la masa se funde con el fondo. Las opacidades salen de cuatro variables CSS
(`--valhala-floor-*`) ajustadas para que la barra de estado y la caja de escribir, que quedan
debajo, sigan legibles.

El color del suelo es una variable aparte de la de los copos: en modo claro los copos son azul
marino (sobre fondo pálido se ven), pero un suelo de ese color sería una mancha de tinta, así que
usa un azul pálido propio.

El suelo no se anima, de modo que sobrevive a "reducir movimiento" cuando los copos se apagan.

## Pendiente de marca

- Los enlaces de ayuda dentro de la app siguen yendo a la documentación de Hermes Agent: apuntarlos al sitio propio
  cuando tenga dirección fija (Intratech o GitHub Pages).
- Certificados de firma (Apple Developer ID, Windows) y cuenta de Partner Center de Indtech.
- Prueba `tests/hermes_cli/test_profiles_run_elsewhere.py::test_a_marker_for_a_link_is_seen_when_the_folders_time_does_not_move`:
  falla también en upstream puro en este Mac, así que no es de Valhala.
