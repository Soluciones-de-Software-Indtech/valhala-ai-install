---
title: Official Domains & Phishing Safety
description: How to verify you are using genuine Valhala AI resources, and how to spot impersonation scams.
---

# Official Domains & Phishing Safety

Valhala AI is distributed by **Indtech**. It is built on the open-source Hermes Agent by Nous Research (MIT), and
Nous Portal is one of the AI providers it can use. This page lists the official sources so you can check anything
that claims to be Valhala AI.

## Official sources

| Address | What it is |
|---|---|
| [github.com/Soluciones-de-Software-Indtech/valhala-ai-install](https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install) | Public source used by the installers and by `valhala update` |
| `raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/...` | The `install.sh` / `install.ps1` installers (same repository) |
| Indtech Intratech | This documentation, for Indtech staff |

Nous Research services Valhala AI talks to when you choose Nous as your AI provider:

| Address | What it is |
|---|---|
| [portal.nousresearch.com](https://portal.nousresearch.com/) | Nous Portal: account sign-in, subscriptions, billing |
| `inference-api.nousresearch.com` | The Nous inference API (no web page) |
| `hermes-assets.nousresearch.com` | Shared assets and mirrors the engine downloads |

Any other account, repository or website that claims to be Valhala AI is not ours.

## Installing from an official source

```bash
# Linux / macOS / WSL2
curl -fsSL https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.sh | bash
```

```powershell
# Windows (native)
iex (irm https://raw.githubusercontent.com/Soluciones-de-Software-Indtech/valhala-ai-install/main/scripts/install.ps1)
```

The other supported routes also stay on official sources: Desktop packages download from the [Valhala AI website](https://hermes-agent.nousresearch.com/), Termux uses the signed APT repository on `hermes-assets.nousresearch.com` (see the [Termux guide](./termux.md), not the script above), Nix builds from the GitHub repository (see [Nix & NixOS](./nix-setup.md)), and Docker pulls `nousresearch/hermes-agent` from Docker Hub. Some guides fetch `install.ps1` straight from the repository at `raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.ps1`; it is the same script.

If an installer, download, image, or "portal" is hosted anywhere other than the sources listed on this page, treat it as untrusted.

## Not official

- **Any source not listed above**, even when it contains "valhala", "hermes" or "hermes-agent", copies the branding, or says it "points to official docs". Read the whole host name: `portal.nousresearch.com.example.net` is not Nous Portal.
- **Cryptocurrency tokens.** There is **no Valhala AI or Nous Research token**. Any account or site promoting one is a scam.
- **GitHub accounts that mass-mention users** in discussions or issues with "community notice" posts and URL-shortener links (`goo.su`, `bit.ly`, etc.). Genuine project announcements never arrive as mass @-mentions with shortlinks.
- **Unsolicited emails** offering credits, hosted "multiplayer Valhala AI" products, or partnership deals that name-drop the project to build trust.

## If you receive a suspicious message

1. **Don't click** shortened or off-domain links; don't enter credentials or connect wallets.
2. **Report the account** to GitHub (`Report abuse` on the profile) or the relevant platform.
3. **Check the host name** against the lists above: if it is not there, it isn't ours.
4. Tell Indtech's support team, or open an issue in the [public repository](https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install/issues).

Valhala AI is MIT-licensed and free to self-host. Nobody legitimate will ever ask you to pay for the open-source agent itself, claim "your account has credits waiting", or DM you an alternate download link.
