---
title: Instalación
sidebar_position: 2
description: Cómo instalar Valhala AI en macOS, Linux y Windows con una sola línea.
---

# Instalación

Valhala AI se instala con **una sola línea** en la terminal. El instalador descarga el código, prepara Python y
sus dependencias, deja el comando `valhala` listo y, si lo pides, compila la app de escritorio.

## Requisitos

| | Qué necesitas |
|---|---|
| Sistema | macOS (Apple Silicon o Intel), Linux de 64 bits (Ubuntu, Debian, Fedora, WSL2…) o Windows 10/11 |
| Herramientas (Mac y Linux) | `git`, `curl`, `tar` y `shasum`/`sha256sum`, que casi siempre vienen con el sistema |
| Herramientas (Windows) | Ninguna: si falta Git, el instalador descarga su propia copia |
| Red | Acceso a GitHub y al proveedor de IA que vayas a usar |
| Equipo | Un portátil de oficina normal sirve para el agente. La app de escritorio y el navegador automático piden más memoria |

Compilar la app de escritorio puede requerir herramientas de compilación del sistema (en Mac, las *Command Line
Tools* de Xcode; en Linux, el compilador y las librerías de desarrollo de tu distribución).

No necesitas instalar Python ni Node a mano: el instalador trae sus propias versiones.

## macOS y Linux

Abre la **Terminal** y pega:

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash
```

Con la app de escritorio incluida:

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash -s -- --include-desktop
```

Al terminar, abre una terminal nueva (o ejecuta el `source` que te indica el instalador) y prueba:

```bash
valhala --version
```

## Windows

Abre **PowerShell** (no hace falta que sea como administrador) y pega:

```powershell
iex (irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1)
```

Con la app de escritorio incluida:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1))) -IncludeDesktop
```

Si prefieres la consola clásica (`cmd.exe`):

```bat
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.cmd -o install.cmd && install.cmd && del install.cmd
```

Cierra y vuelve a abrir la consola para que reconozca el comando `valhala`.

:::tip WSL
En Windows también puedes instalarlo dentro de WSL2 (Ubuntu) con la línea de macOS y Linux.
:::

## Opciones del instalador

| macOS / Linux | Windows | Qué hace |
|---|---|---|
| `--include-desktop` | `-IncludeDesktop` | Compila también la app de escritorio |
| `--non-interactive` | `-NonInteractive` | No hace preguntas (útil para instalar en muchos equipos) |
| `--skip-browser` | `-SkipBrowser` | No instala el navegador Chromium que usa el agente |
| `--skip-computer-use` | `-SkipComputerUse` | No instala el controlador para manejar el escritorio |
| `--dir RUTA` | `-InstallDir RUTA` | Instala el código en otra carpeta |
| `--hermes-home RUTA` | `-HermesHome RUTA` | Usa otra carpeta de datos |

## Dónde queda instalado

| | macOS / Linux | Windows |
|---|---|---|
| Datos (configuración, sesiones, memoria, skills) | `~/.hermes` | `%LOCALAPPDATA%\hermes` |
| Código del programa | `~/.hermes/hermes-agent` | `%LOCALAPPDATA%\hermes\hermes-agent` |
| Comando `valhala` | `~/.local/bin/valhala` | `%LOCALAPPDATA%\hermes\bin\valhala` |

## Avisos de seguridad al abrir la app

Mientras Indtech no firme digitalmente los instaladores, el sistema muestra un aviso la primera vez:

- **macOS**: "No se puede abrir Valhala AI porque Apple no puede comprobar…". Ve a **Configuración del Sistema →
  Privacidad y seguridad** y pulsa **Abrir de todas formas**.
- **Windows**: "Windows protegió su PC". Pulsa **Más información → Ejecutar de todas formas**.

Solo pasa la primera vez. Cuando haya certificados de firma, el aviso desaparece.

## Actualizar

```bash
valhala update
```

Descarga la última versión publicada por Indtech, actualiza dependencias y, si la tienes, recompila la app de
escritorio. La app también avisa cuando hay una actualización.

## Desinstalar

```bash
valhala uninstall
```

Te pregunta si quieres conservar tus datos (`~/.hermes`) o borrarlo todo.
