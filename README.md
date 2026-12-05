<p align="center">
  <img src="website/static/img/valhala-ai-banner.png" alt="Valhala AI by Indtech" width="100%">
</p>

# Valhala AI by Indtech

**Valhala AI** es el agente de inteligencia artificial de **Indtech**: trabaja en tu equipo, aprende de lo que haces
con él (memoria y *skills*), atiende canales como Telegram, WhatsApp, Slack o Teams, programa tareas y se conecta a
cualquier proveedor de IA (Nous Portal, OpenAI, Anthropic, OpenRouter, Google, modelos locales…).

*Valhala AI is Indtech's AI agent, built on the open-source Hermes Agent by Nous Research (MIT).*

## Instalación — una línea

**macOS · Linux · WSL2**

```bash
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash
```

Con la app de escritorio: añade `-s -- --include-desktop` después de `bash`.

**Windows (PowerShell)**

```powershell
iex (irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1)
```

Con la app de escritorio:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1))) -IncludeDesktop
```

Luego, en una terminal nueva:

```bash
valhala setup     # elegir proveedor de IA y modelo
valhala           # conversar
valhala desktop   # abrir la app de escritorio
```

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
