---
title: Administración (equipo Indtech)
sidebar_position: 13
description: Cómo publica Indtech las versiones de Valhala AI, despliegue en varios equipos, perfiles y copias de seguridad.
---

# Administración (equipo Indtech)

Esta página es para quien administra Valhala AI en Indtech o en un cliente.

## Cómo se publica una versión

Hay **dos repositorios**:

| Repositorio | Visibilidad | Para qué |
|---|---|---|
| `Soluciones-de-Software-Indtech/valhala-ai` | Privado | Desarrollo: ramas `indtech` (trabajo), `main` (igual a `indtech`) y `upstream-main` (espejo de Hermes Agent de Nous) |
| `Soluciones-de-Software-Indtech/valhala-ai-install` | Público | Lo que descargan los instaladores y `valhala update`. Solo recibe una "foto" del código por publicación, sin la historia de desarrollo |

Flujo de una versión:

1. Traer mejoras de Nous a `upstream-main` y fusionarlas en `indtech`.
2. Ejecutar `python scripts/valhala-rebrand.py` (renombra lo visible) y las pruebas.
3. Subir `indtech` y `main` al repo privado.
4. Publicar:

   ```bash
   scripts/valhala-publish.sh
   ```

   El script crea un commit con el árbol de `indtech` encima del anterior publicado y lo sube a `main` del repo
   público. Si no hay cambios, no publica nada.

Los equipos instalados siguen la rama `main` del repo público: con `valhala update` (o el aviso de la app)
reciben la publicación nueva.

El detalle técnico del rebrand (qué se renombra y qué no, y por qué) está en `VALHALA.md` del repo privado.

## Instalar en muchos equipos

El instalador acepta un modo sin preguntas:

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash -s -- --non-interactive
```

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1))) -NonInteractive
```

Después se copia a cada equipo la configuración base (`config.yaml`, `SOUL.md`, skills) o se importa un perfil.

## Perfiles

Un **perfil** es un Valhala AI independiente en el mismo equipo, con su propia configuración, memoria, skills y
canales. Sirve, por ejemplo, para tener un agente por cliente.

```bash
valhala profile --help
valhala profile export NOMBRE      # empaqueta un perfil (sin llaves) para compartirlo
valhala profile import archivo.tar.gz
```

## Copias de seguridad

```bash
valhala backup                 # crea un .zip con todo ~/.hermes
valhala import respaldo.zip    # lo restaura
```

:::warning
El respaldo incluye `~/.hermes/.env` con las llaves de API. Guárdalo como información confidencial.
:::

## Firma de instaladores

Hoy la app de escritorio se compila en cada equipo y no lleva firma digital, por eso macOS y Windows muestran un
aviso la primera vez. Para quitarlo hace falta:

- **macOS**: cuenta de Apple Developer (USD 99 al año) para firmar y *notarizar* la app.
- **Windows**: un certificado de firma de código (aprox. USD 200–500 al año).

Con los certificados, el pipeline puede publicar instaladores firmados (`.dmg`, `.msix`) en el repo público.
