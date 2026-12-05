---
title: Comandos principales
sidebar_position: 11
description: Referencia rápida de los comandos de Valhala AI.
---

# Comandos principales

`valhala --help` muestra la lista completa y `valhala COMANDO --help` la ayuda de cada uno.

## Uso diario

| Comando | Qué hace |
|---|---|
| `valhala` | Abre el chat |
| `valhala --continue` | Retoma la última conversación |
| `valhala -z "pregunta"` | Una sola pregunta, imprime solo la respuesta |
| `valhala desktop` | Abre la app de escritorio |
| `valhala sessions list` | Lista las conversaciones |
| `valhala insights` | Estadísticas de uso |

## Configuración

| Comando | Qué hace |
|---|---|
| `valhala setup` | Asistente de configuración completo |
| `valhala model` | Elige proveedor y modelo |
| `valhala fallback` | Proveedores de respaldo |
| `valhala config edit` | Abre `config.yaml` |
| `valhala config set clave valor` | Cambia un valor |
| `valhala tools` | Herramientas activas por canal |
| `valhala skin` | Apariencia de la terminal |
| `valhala profile` | Perfiles: varios Valhala AI independientes en el mismo equipo |

## Capacidades

| Comando | Qué hace |
|---|---|
| `valhala skills …` | Buscar, instalar y administrar skills |
| `valhala mcp …` | Conectar servidores MCP |
| `valhala gateway …` | Canales de mensajería |
| `valhala cron …` | Trabajos programados |
| `valhala kanban …` | Tablero de tareas |
| `valhala memory` | Proveedor de memoria externo |

## Mantenimiento

| Comando | Qué hace |
|---|---|
| `valhala update` | Actualiza a la última versión de Indtech |
| `valhala doctor` | Revisa configuración y dependencias |
| `valhala status` | Estado de todos los componentes |
| `valhala logs` | Muestra los registros |
| `valhala backup` · `valhala import` | Copia de seguridad y restauración |
| `valhala pause` · `valhala resume` | Parada de emergencia de trabajos y canales |
| `valhala uninstall` | Desinstala |

:::info `valhala` y `hermes`
Son el mismo programa. `valhala` es el nombre que verás en todas partes; `hermes` sigue funcionando porque es el
nombre técnico del motor.
:::
