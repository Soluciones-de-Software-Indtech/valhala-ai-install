<p align="center">
  <img src="website/static/img/valhala-ai-banner.png" alt="Valhala AI by Indtech" width="100%">
</p>

# Valhala AI by Indtech

**Valhala AI** es el agente de inteligencia artificial de **Indtech**: trabaja en tu equipo, aprende de lo que haces
con él (memoria y *skills*), atiende canales como Telegram, WhatsApp, Slack o Teams, programa tareas y se conecta a
cualquier proveedor de IA (Nous Portal, OpenAI, Anthropic, OpenRouter, Google, modelos locales…).

*Valhala AI is Indtech's AI agent, built on the open-source Hermes Agent by Nous Research (MIT).*

## Instalación

El repositorio de instalación es **público**: no hace falta cuenta ni permisos para clonarlo.

```
https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git
```

En los tres sistemas hay dos caminos: **una línea** (descarga e instala sola, es la recomendada) o
**clonar** el repositorio y correr el instalador desde adentro. El resultado es el mismo.

---

### macOS

Requisitos: macOS 14 o superior, Apple Silicon o Intel, y las Herramientas de Línea de Comandos
(`xcode-select --install`).

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash
```

Clonando:

```bash
git clone https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git
cd valhala-ai-install
./scripts/install.sh
```

Con la app de escritorio, agrega `--include-desktop` al final del `install.sh` (o
`-s -- --include-desktop` después de `bash` en la versión de una línea). La app **no está firmada
con un Apple Developer ID**, así que la primera vez macOS la bloquea: hay que abrirla desde
Ajustes del Sistema → Privacidad y seguridad → **Abrir de todas formas**.

---

### Linux

Requisitos: una distribución con `glibc` reciente (Ubuntu 22.04 o superior, Debian 12, Fedora 38…),
`git` y `curl`.

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash
```

Clonando:

```bash
git clone https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git
cd valhala-ai-install
./scripts/install.sh
```

Mismo `--include-desktop` para la app de escritorio.

---

### Windows

Requisitos: Windows 10 22H2 o superior, y **PowerShell abierto como usuario normal** (no hace falta
administrador). Es instalación **nativa**: no necesita WSL.

```powershell
iex (irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1)
```

Clonando:

```powershell
git clone https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git
cd valhala-ai-install
powershell -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

Se instala en `%LOCALAPPDATA%\hermes`. Si PowerShell se niega a ejecutar el guion, es la directiva
de ejecución: el `-ExecutionPolicy Bypass` de arriba es justamente para eso.

> **Ojo con la app de escritorio en Windows.** Se empaqueta como **MSIX**, y Windows no instala un
> MSIX sin firmar. Hoy Indtech todavía no tiene el certificado de firma ni la cuenta de Partner
> Center, así que `-IncludeDesktop` compila el paquete pero el equipo lo va a rechazar al
> instalarlo. **En Windows, por ahora, se usa el agente desde la terminal.**

---

### Después de instalar, en cualquiera de los tres

Abre una terminal **nueva** (para que tome el PATH) y:

```bash
valhala setup     # elegir proveedor de IA y modelo
valhala           # conversar
valhala desktop   # abrir la app de escritorio (macOS y Linux)
```

Para actualizar más adelante: `valhala update`.

## Documentación

- **Manual de usuario (español)**: [`website/docs/manual`](website/docs/manual/index.md) — instalación, primeros pasos,
  app de escritorio, proveedores, canales, skills y memoria, seguridad, comandos, solución de problemas y FAQ.
- **Referencia técnica (inglés)**: [`website/docs`](website/docs/index.mdx) — cada función en detalle.

## Soporte

Equipo de Indtech (Intratech) o
[incidencias en GitHub](https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install/issues).

## Licencia y atribución

Valhala AI es una distribución de [Hermes Agent](https://github.com/NousResearch/hermes-agent) de
[Nous Research](https://nousresearch.com), bajo licencia MIT (ver [`LICENSE`](LICENSE)). Indtech agrega su marca,
su configuración y su canal de actualizaciones, y desactiva la telemetría hacia Nous Research.
