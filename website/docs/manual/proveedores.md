---
title: Modelos y proveedores de IA
sidebar_position: 5
description: Qué proveedores de IA puede usar Valhala AI y cómo configurarlos.
---

# Modelos y proveedores de IA

Valhala AI no trae un modelo propio: se conecta al **proveedor de IA** que elijas. Puedes tener varios
configurados y cambiar en cualquier momento.

## Cambiar de modelo

```bash
valhala model
```

o, dentro de una conversación, `/model`. El asistente lista los proveedores, te pide la llave o el inicio de sesión
y luego el modelo.

## Proveedores más usados

| Proveedor | Cómo se conecta | Nota |
|---|---|---|
| **Nous Portal** | Inicio de sesión con `valhala portal` | Proveedor de Nous Research, con su propia facturación |
| **OpenAI** | Llave de API o inicio de sesión con cuenta ChatGPT/Codex | |
| **Anthropic (Claude)** | Llave de API | |
| **OpenRouter** | Llave de API | Da acceso a cientos de modelos con una sola llave |
| **Google (Gemini)** | Llave de API | |
| **Azure AI Foundry / AWS Bedrock** | Llave o credenciales de la nube | Útil para clientes que exigen su propia nube |
| **Ollama, LM Studio, vLLM** | Dirección local (`http://localhost:…`) | Modelos en tu propio equipo, sin enviar datos afuera |

La lista completa y cómo configurar cada uno está en la Referencia técnica (EN) → *AI Providers*.

## Respaldo automático

Si el modelo principal falla (límite de uso, caída del servicio), Valhala AI puede pasar a otro:

```bash
valhala fallback
```

## Dónde quedan las llaves

Las llaves se guardan en `~/.hermes/.env`, solo en tu equipo. Nunca las compartas ni las pegues en un chat.
Para manejar varias llaves de un mismo proveedor: `valhala auth`.

:::tip Privacidad
Si la información es sensible (datos de clientes, documentos internos), usa un modelo local con Ollama o un proveedor
contratado por la empresa con acuerdo de confidencialidad.
:::
