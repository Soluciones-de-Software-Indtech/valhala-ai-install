---
title: Canales de mensajería
sidebar_position: 6
description: Usar Valhala AI desde Telegram, WhatsApp, Slack, Microsoft Teams, Discord y otros.
---

# Canales de mensajería

Con el **gateway**, Valhala AI atiende mensajes desde aplicaciones de chat: le escribes desde el celular y trabaja en
tu equipo o en el servidor donde esté instalado.

## Canales disponibles

Telegram, WhatsApp, Slack, Microsoft Teams, Discord, Signal, correo electrónico, SMS, Matrix, Mattermost,
Google Chat, Home Assistant, webhooks y varios más. Cada uno tiene su guía en la Referencia técnica (EN) →
*Messaging*.

## Configurarlo

```bash
valhala gateway setup
```

El asistente pide los datos de cada canal (por ejemplo, el token del bot de Telegram) y quién puede hablarle.

Para que quede funcionando siempre, aunque cierres la terminal o reinicies el equipo:

```bash
valhala gateway install
valhala gateway start
```

| Comando | Qué hace |
|---|---|
| `valhala gateway status` | Muestra si está corriendo |
| `valhala gateway restart` | Lo reinicia (después de cambiar la configuración) |
| `valhala gateway stop` | Lo detiene |
| `valhala gateway run` | Lo corre en primer plano, útil para ver errores |

## Quién puede hablarle

Por seguridad, el agente **solo responde a usuarios autorizados**. Cuando alguien nuevo le escribe por mensaje
directo recibe un código de emparejamiento de un solo uso (vence en una hora), y tú lo apruebas:

```bash
valhala pairing approve telegram XKGH5N7P   # aprobar el código que te pasaron
valhala pairing list                        # ver pendientes y aprobados
valhala pairing revoke telegram 123456789   # quitar el acceso
```

:::warning
Quien hable con el agente puede pedirle que actúe en el equipo donde está instalado. Autoriza solo a personas de
confianza y revisa la página de [Seguridad](./seguridad.md).
:::

## Enviar mensajes desde scripts

```bash
valhala send --help
```

permite que un script o un trabajo programado envíe un aviso a un canal configurado.
