---
title: Automatización
sidebar_position: 9
description: Trabajos programados, objetivos, ciclos y tablero kanban en Valhala AI.
---

# Automatización

## Trabajos programados (cron)

El agente puede hacer tareas solo, a una hora o cada cierto tiempo, y enviarte el resultado por un canal.

```bash
valhala cron create "every 2h" "Revisa el estado de los servidores y avísame si algo falla"
valhala cron create "0 8 * * 1-5" "Resume los correos importantes de ayer"
valhala cron list
valhala cron pause ID
valhala cron remove ID
```

También puedes pedírselo en lenguaje normal dentro del chat: *"todos los lunes a las 8 hazme un resumen de…"*.
Para que los trabajos corran con el equipo sin sesión abierta, deja el gateway instalado como servicio (ver
[Canales](./canales.md#configurarlo)).

:::note
En un trabajo programado no hay nadie para aprobar comandos peligrosos; por defecto se **bloquean** y el agente
busca otra forma de hacerlo.
:::

## Objetivos y ciclos en el chat

| Comando | Qué hace |
|---|---|
| `/goal texto` | Un objetivo que el agente persigue durante varios turnos hasta cumplirlo |
| `/loop 10m texto` | Repite una instrucción cada cierto tiempo |
| `/bg texto` | Lanza una tarea en segundo plano mientras sigues conversando |
| `/queue texto` | Deja la siguiente instrucción en cola sin interrumpir |

## Tablero kanban

Para trabajos largos o en equipo, `valhala kanban` maneja un tablero de tareas que varios perfiles del agente
pueden tomar, comentar y cerrar.

## Desde scripts

```bash
valhala -z "Resume el archivo informe.txt en 5 viñetas" > resumen.txt
```

`-z` hace una sola pregunta e imprime solo la respuesta: sirve para scripts, tareas de Windows o pipelines.
