---
title: Skills y memoria
sidebar_position: 7
description: Cómo aprende Valhala AI — memoria entre sesiones y skills (habilidades).
---

# Skills y memoria

Valhala AI mejora con el uso de dos maneras: **recuerda** cosas de ti y de tu entorno (memoria), y **aprende
procedimientos** que puede repetir (skills).

## Memoria

El agente guarda notas cortas en dos archivos:

| Archivo | Qué guarda |
|---|---|
| `~/.hermes/memories/MEMORY.md` | Datos de tu entorno, convenciones y cosas que aprendió |
| `~/.hermes/memories/USER.md` | Tu perfil: preferencias, forma de trabajar, lo que esperas |

Además puede **buscar en conversaciones anteriores** cuando necesita algo de una sesión pasada.

- Para que recuerde algo, díselo: *"recuerda que los informes van siempre en PDF"*.
- Para que olvide algo: *"olvida lo de los informes en PDF"*, o edita los archivos.
- `/journey` muestra una línea de tiempo de lo que ha aprendido.

:::tip
Empieza una conversación nueva (`/new`) cuando cambies de tema. La memoria pasa a la sesión nueva y el agente
trabaja más rápido con un contexto corto.
:::

## Skills (habilidades)

Una **skill** es un procedimiento escrito (un archivo `SKILL.md`) que el agente sigue para un tipo de tarea:
revisar un PR, hacer un informe, generar un diagrama… Viven en `~/.hermes/skills/`.

Cada skill instalada es también un comando:

```text
/excalidraw dibuja el flujo de aprobación de compras
```

| Comando | Qué hace |
|---|---|
| `valhala skills browse` | Explora las skills disponibles |
| `valhala skills search palabra` | Busca en los catálogos |
| `valhala skills install nombre` | Instala una skill |
| `valhala skills list` | Lista las instaladas |
| `/learn fuente` | Crea una skill nueva a partir de una carpeta, una página web o lo que acaban de hacer juntos |

El agente también crea y mejora skills por su cuenta a partir de la experiencia; un proceso en segundo plano
(*curator*) las mantiene ordenadas (`valhala curator status`).

:::warning Skills de terceros
Una skill son instrucciones que el agente va a seguir. Instala solo skills de fuentes en las que confíes;
`valhala skills inspect nombre` muestra el contenido antes de instalarla.
:::
