---
title: Solución de problemas
sidebar_position: 12
description: Qué hacer cuando Valhala AI no funciona como esperas.
---

# Solución de problemas

## Primer paso: el diagnóstico

```bash
valhala doctor
```

Revisa configuración, dependencias y conexión con el proveedor, y propone cómo arreglar lo que encuentre.

## Problemas frecuentes

| Síntoma | Qué hacer |
|---|---|
| `valhala: command not found` | Abre una terminal nueva. Si sigue, revisa que `~/.local/bin` (Mac/Linux) o `%LOCALAPPDATA%\hermes\bin` (Windows) esté en el PATH |
| "No API key" o error 401 | Configura de nuevo el proveedor con `valhala model` |
| Error 429 o "rate limit" | El proveedor limitó el uso. Espera, cambia de modelo o configura un respaldo (`valhala fallback`) |
| El agente no responde en Telegram/WhatsApp | `valhala gateway status`; si está detenido, `valhala gateway restart`. Para ver el error, `valhala gateway run` |
| La app de escritorio no abre | Ejecuta `valhala desktop` desde la terminal para ver el mensaje de error |
| macOS dice que la app "está dañada" o "no se puede verificar" | Ver [Avisos de seguridad](./instalacion.md#avisos-de-seguridad-al-abrir-la-app) |
| Todo va lento | Empieza una conversación nueva (`/new`) o compacta la actual (`/compress`) |
| Algo se rompió tras actualizar | `valhala doctor`; si no basta, reinstala con la línea de instalación: conserva tus datos |

## Registros

```bash
valhala logs            # ver los registros
valhala logs --help     # filtrar por nivel, componente o fecha
```

## Pedir ayuda a Indtech

1. Ejecuta `valhala dump` y guarda el resultado: es un resumen de tu instalación, **sin llaves**.
2. Escribe al equipo de Indtech (Intratech o
   [incidencias en GitHub](https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install/issues)) con el
   resumen, lo que intentabas hacer y el mensaje de error.

:::warning
`valhala debug share` sube un resumen a un sitio público de *pastes*. No lo uses con información de clientes;
prefiere `valhala dump` y envíalo por un canal interno.
:::
