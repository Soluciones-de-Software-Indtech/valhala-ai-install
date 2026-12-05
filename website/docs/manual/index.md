---
slug: /manual
title: Qué es Valhala AI
sidebar_label: Qué es Valhala AI
sidebar_position: 1
description: Valhala AI es el agente de inteligencia artificial de Indtech. Manual de usuario en español.
---

# Valhala AI by Indtech

**Valhala AI** es el agente de inteligencia artificial de **Indtech**. No es solo un chat: es un asistente que
trabaja en tu computador, aprende de lo que haces con él y puede actuar por ti.

Puede:

- **Conversar y resolver tareas** desde la terminal, desde una interfaz de texto (TUI) o desde la **app de escritorio**.
- **Usar herramientas**: ejecutar comandos, leer y escribir archivos, navegar la web, programar y revisar código.
- **Aprender**: guarda **memoria** entre sesiones y crea **skills** (habilidades) a partir de la experiencia.
- **Atender canales de mensajería** como Telegram, WhatsApp, Slack, Microsoft Teams o Discord con el *gateway*.
- **Programar trabajos** que corren solos (cron), coordinar tableros (kanban) y conectarse a servidores **MCP**.
- **Trabajar con distintos modelos de IA**: Nous Portal, OpenAI, Anthropic, OpenRouter, Google, modelos locales
  con Ollama y muchos más.

## Cómo está hecho

Valhala AI está construido sobre **Hermes Agent**, el agente de código abierto de **Nous Research** (licencia MIT).
Indtech le pone su marca, su configuración y sus decisiones de servicio:

| Tema | En Valhala AI |
|---|---|
| Marca, persona e interfaz | Valhala AI by Indtech, en español por defecto |
| Instalación y actualizaciones | Desde el repositorio de Indtech |
| Telemetría de uso hacia Nous Research | **Apagada** |
| Hermes Cloud y el acceso web a través de Nous | No se ofrecen |
| Nous Portal | Disponible como **proveedor de IA**, igual que OpenAI o Anthropic |

:::info Un detalle técnico que vas a ver
Por dentro el programa conserva los nombres técnicos de Hermes: la carpeta de datos se llama `~/.hermes` y las
variables de entorno empiezan por `HERMES_`. El comando que usas es **`valhala`**, aunque `hermes` también funciona
porque es el mismo programa. Mantenerlo así permite recibir las mejoras de Hermes Agent sin romper nada.
:::

## Por dónde empezar

1. [Instalación](./instalacion.md): una línea en Mac, Linux o Windows.
2. [Primeros pasos](./primeros-pasos.md): elegir un modelo y tener la primera conversación.
3. [La app de escritorio](./app-escritorio.md).
4. [Solución de problemas](./problemas.md) si algo no funciona.

La **Referencia técnica (EN)** del menú superior trae la documentación completa en inglés, página por página,
para cada función.
