---
title: Primeros pasos
sidebar_position: 3
description: Configurar el modelo de IA y tener la primera conversación con Valhala AI.
---

# Primeros pasos

## 1. El asistente de configuración

La primera vez, ejecuta:

```bash
valhala setup
```

El asistente te pregunta, paso a paso:

1. **Qué proveedor de IA vas a usar** (Nous Portal, OpenAI, Anthropic, OpenRouter, Google, un modelo local…).
2. **La llave o el inicio de sesión** de ese proveedor. Las llaves quedan en `~/.hermes/.env`, solo en tu equipo.
3. **Qué modelo** usar por defecto.
4. Opcionalmente, **canales de mensajería** (Telegram, WhatsApp, Slack…) y herramientas extra.

Puedes repetirlo cuando quieras. Para cambiar solo el modelo:

```bash
valhala model
```

## 2. La primera conversación

```bash
valhala
```

Se abre el chat en la terminal. Escribe lo que necesitas en lenguaje normal, por ejemplo:

> Revisa la carpeta Descargas y dime qué archivos pesan más de 1 GB.

El agente decide qué herramientas usar (terminal, archivos, web…), te muestra lo que va haciendo y te
**pide permiso** antes de ejecutar algo delicado (borrar archivos, instalar programas…).

Para salir escribe `/exit` o pulsa `Ctrl+D`.

## 3. Comandos dentro del chat

Dentro del chat, todo lo que empieza por `/` es un comando:

| Comando | Para qué sirve |
|---|---|
| `/help` | Lista todos los comandos |
| `/new` | Empieza una conversación nueva |
| `/resume` | Vuelve a una conversación anterior |
| `/model` | Cambia de modelo sin salir |
| `/retry` · `/undo` | Repite la última respuesta · deshace el último intercambio |
| `/stop` | Detiene lo que el agente esté haciendo |
| `/status` | Muestra modelo, proveedor y sesión actual |
| `/skills` | Busca e instala habilidades |
| `/goal texto` | Le da un objetivo que persigue en varios turnos |
| `/btw pregunta` | Pregunta algo al margen sin interrumpir la tarea |
| `/save md` | Exporta la conversación a Markdown |

La lista completa está en la Referencia técnica (EN) → *Slash Commands*.

## 4. Otras formas de usarlo

| Forma | Comando | Cuándo |
|---|---|---|
| Chat en terminal | `valhala` | El día a día |
| Interfaz de texto completa | `valhala --tui` | Si prefieres paneles dentro de la terminal |
| App de escritorio | `valhala desktop` | Ventanas, adjuntos y vista cómoda. Ver [App de escritorio](./app-escritorio.md) |
| Una sola pregunta | `valhala -z "resume este archivo" ` | Scripts y automatizaciones: imprime solo la respuesta |
| En el navegador | `valhala webapp` | Usarlo desde el navegador del mismo equipo |

## 5. Tus archivos de personalidad

| Archivo | Qué contiene |
|---|---|
| `~/.hermes/SOUL.md` | La personalidad del agente: tono, idioma, reglas. Viene con la persona de Valhala AI y puedes editarla |
| `~/.hermes/config.yaml` | La configuración (`valhala config edit` lo abre) |
| `~/.hermes/.env` | Llaves de API y secretos |
| `AGENTS.md` en un proyecto | Instrucciones para trabajar en esa carpeta en particular |
