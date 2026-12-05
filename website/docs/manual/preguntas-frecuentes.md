---
title: Preguntas frecuentes
sidebar_position: 14
description: Preguntas frecuentes sobre Valhala AI by Indtech.
---

# Preguntas frecuentes

### ¿Valhala AI es lo mismo que Hermes Agent?

Está construido sobre Hermes Agent, de código abierto (MIT), de Nous Research. Indtech le pone su marca, su persona,
su configuración y su canal de actualizaciones, y apaga los servicios que envían datos a Nous (telemetría, Hermes
Cloud). Las mejoras de Hermes Agent se incorporan periódicamente.

### ¿Por qué a veces veo "hermes"?

Es el nombre técnico del motor: la carpeta `~/.hermes`, las variables `HERMES_…` y el comando `hermes`, que es el
mismo programa que `valhala`. Se conservan para poder seguir recibiendo las mejoras sin romper nada.

### ¿Cuánto cuesta?

Valhala AI no cobra por uso. Lo que se paga es el **proveedor de IA** que elijas (OpenAI, Anthropic, Nous Portal,
OpenRouter…), según su tarifa. Con un modelo local (Ollama) no hay costo por uso.

### ¿Mis conversaciones se envían a Indtech?

No. Las conversaciones, la memoria y las skills quedan en tu equipo. Lo que escribes viaja solo al proveedor de IA
que configuraste.

### ¿Funciona sin internet?

Sí, con un modelo local (Ollama, LM Studio, vLLM) y sin herramientas que necesiten la web.

### ¿Puedo usarlo en el celular?

Sí, a través de un canal de mensajería (Telegram, WhatsApp, Slack, Teams…). Ver [Canales](./canales.md).

### ¿Qué es Nous Portal y por qué aparece?

Es el servicio de modelos de IA de Nous Research. En Valhala AI es un **proveedor más**, como OpenAI o Anthropic,
con su propia cuenta y facturación. No es obligatorio usarlo.

### ¿Cómo actualizo?

`valhala update`, o el aviso de actualización de la app de escritorio.

### ¿Dónde reporto un error?

En la Intratech o en
[incidencias en GitHub](https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install/issues). Ver
[Solución de problemas](./problemas.md#pedir-ayuda-a-indtech).
