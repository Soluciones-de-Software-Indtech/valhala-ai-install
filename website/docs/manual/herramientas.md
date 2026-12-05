---
title: Herramientas y conexiones
sidebar_position: 8
description: Las herramientas del agente, el navegador, el control del escritorio y los servidores MCP.
---

# Herramientas y conexiones

Las **herramientas** son lo que el agente puede *hacer*: ejecutar comandos en la terminal, leer y escribir
archivos, buscar y leer páginas web, manejar un navegador, generar imágenes, delegar trabajo en subagentes…

## Activar o desactivar herramientas

```bash
valhala tools
```

Permite elegir qué herramientas tiene el agente en cada lugar (terminal, app, Telegram, Slack…). Dentro del chat,
`/tools list` muestra las activas.

## Navegador

El agente puede abrir páginas, llenar formularios y leer contenido con su propio Chromium (lo instala el
instalador, salvo que uses `--skip-browser`). También puede conectarse a tu navegador con `/browser connect`.

## Control del escritorio (*computer use*)

En macOS, Windows y Linux el agente puede ver la pantalla y usar el mouse y el teclado para manejar aplicaciones.
Se administra con `valhala computer-use`. El sistema operativo pide permisos la primera vez.

## Servidores MCP

**MCP** (*Model Context Protocol*) es un estándar para conectar el agente a otros sistemas: Jira, GitHub, bases de
datos, el sistema de archivos, herramientas internas…

```bash
# Un servidor remoto
valhala mcp add deepwiki --url https://mcp.deepwiki.com/mcp

# Uno con inicio de sesión
valhala mcp add linear --url https://mcp.linear.app/mcp --auth oauth

valhala mcp list      # ver los configurados
valhala mcp test NOMBRE
```

:::warning
Un servidor MCP le da al agente acceso a otro sistema. Conecta solo servidores de confianza y con permisos
mínimos (por ejemplo, una cuenta de solo lectura cuando baste).
:::
