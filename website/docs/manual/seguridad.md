---
title: Seguridad y privacidad
sidebar_position: 10
description: Aprobaciones, permisos, secretos y privacidad en Valhala AI.
---

# Seguridad y privacidad

Valhala AI actúa en tu equipo con tus permisos. Estas son las protecciones y las buenas prácticas.

## Aprobación de comandos peligrosos

Antes de ejecutar algo delicado (borrar archivos, cambiar permisos, instalar software…) el agente pide permiso.
El modo se cambia con `/approvals` en el chat o en `~/.hermes/config.yaml` (`approvals.mode`):

| Modo | Comportamiento |
|---|---|
| **smart** (por defecto) | Un modelo auxiliar evalúa el riesgo: aprueba lo inofensivo, bloquea lo claramente peligroso y te pregunta en los casos dudosos |
| **manual** | Siempre te pregunta |
| **off** | No pregunta nada. **Solo** para entornos aislados (contenedores, pruebas) |

`/yolo` desactiva las preguntas en la conversación actual. Úsalo con cuidado.

Hay además una **lista negra fija** de comandos destructivos que nunca se ejecutan, y puedes añadir los tuyos en
`approvals.deny`.

## Secretos

- Las llaves de API viven en `~/.hermes/.env`, solo en tu equipo. No las pegues en el chat.
- Para gestores de contraseñas (Bitwarden, 1Password): `valhala secrets`.
- `valhala vault` guarda credenciales cifradas para autocompletar formularios.

## Privacidad

| Tema | En Valhala AI |
|---|---|
| Telemetría de uso hacia Nous Research | Apagada |
| Hermes Cloud y relay web de Nous | No se ofrecen |
| Conversaciones, memoria y skills | Se guardan en tu equipo (`~/.hermes`) |
| Lo que escribes al agente | Viaja al proveedor de IA que elegiste, con sus propias condiciones |

Para información sensible usa un modelo local (Ollama, LM Studio) o un proveedor contratado por la empresa.

## Buenas prácticas

1. Autoriza en los canales de mensajería solo a personas de confianza.
2. Revisa una skill (`valhala skills inspect`) o un servidor MCP antes de instalarlo.
3. No le des al agente cuentas con más permisos de los necesarios.
4. Mantén Valhala AI actualizado: `valhala update`.
5. Para una auditoría de dependencias y plugins: `valhala security`.
6. Ante cualquier duda o incidente, escribe al equipo de Indtech.
