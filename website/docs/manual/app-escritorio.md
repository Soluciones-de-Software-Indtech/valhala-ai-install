---
title: App de escritorio
sidebar_position: 4
description: La app de escritorio de Valhala AI para macOS, Windows y Linux.
---

# App de escritorio

La app de escritorio es la forma más cómoda de usar Valhala AI: ventanas, historial de conversaciones a un lado,
adjuntar archivos arrastrándolos y ver con calma lo que hace el agente. Usa el mismo agente, la misma memoria y
la misma configuración que el comando `valhala`.

## Instalarla

Si no la incluiste al instalar, vuelve a ejecutar el instalador con la opción de escritorio
(`--include-desktop` en Mac/Linux, `-IncludeDesktop` en Windows; ver [Instalación](./instalacion.md)) o, si ya
tienes `valhala`:

```bash
valhala desktop
```

La primera vez compila la app (tarda unos minutos) y luego la abre. Las siguientes veces abre directamente.

## Qué vas a encontrar

- **Conversaciones** a la izquierda: busca, renombra, archiva o retoma cualquier sesión.
- **Selector de modelo** para cambiar de modelo o proveedor en la conversación.
- **Adjuntos**: arrastra archivos o imágenes a la ventana.
- **Configuración**: proveedores, herramientas, skills, canales y apariencia, sin editar archivos a mano.
- **Actualizaciones**: la app avisa cuando Indtech publica una versión nueva.

## Avisos del sistema

Mientras los instaladores no tengan firma digital de Indtech, macOS y Windows muestran un aviso la primera vez que
abres la app. Es normal: sigue los pasos de [Instalación → Avisos de seguridad](./instalacion.md#avisos-de-seguridad-al-abrir-la-app).

## Conectarse a otro equipo

La app puede manejar un Valhala AI que corre en otro equipo (un servidor, un Mac Mini de la oficina). En ese equipo
se ejecuta `valhala serve` y en la app se configura en **Settings → Gateways → Primary gateway → Connection
mode → Remote gateway**, con la URL de ese equipo. El detalle está en la Referencia técnica
(EN) → *Desktop*.
