"""Marca Valhala AI (Indtech).

Este es el ÚNICO lugar donde vive la identidad de Valhala. Los archivos de Hermes solo importan
de aquí, para que los merges con upstream (NousResearch/hermes-agent) toquen el mínimo posible.

Valhala AI es una distribución de Hermes Agent de Nous Research (licencia MIT): el LICENSE
original y la atribución se conservan.
"""
import os
import re
from typing import Any

PRODUCT_NAME = "Valhala AI"
COMPANY = "Indtech"
CLI_NAME = "valhala"
TAGLINE = "la inteligencia artificial de Indtech"
UPSTREAM_ATTRIBUTION = "Basado en Hermes Agent de Nous Research (MIT)"
SYMBOL = "⛨"

# La suite de pruebas de upstream verifica la distribución de Nous (su repositorio, sus releases y su
# telemetría). tests/conftest.py la activa con esta variable; Valhala AI nunca la usa.
_UPSTREAM_DISTRIBUTION = os.environ.get("VALHALA_UPSTREAM_DISTRIBUTION") == "1"

# Dónde vive el código de Valhala AI: instalador, actualizaciones y reportes apuntan aquí, no a Nous.
REPO_SLUG = "NousResearch/hermes-agent" if _UPSTREAM_DISTRIBUTION else "Soluciones-de-Software-Indtech/valhala-ai-install"
REPO_URL = f"https://github.com/{REPO_SLUG}.git"
REPO_WEB = f"https://github.com/{REPO_SLUG}"
_INSTALL_BASE = ("https://hermes-agent.nousresearch.com" if _UPSTREAM_DISTRIBUTION
                 else f"https://raw.githubusercontent.com/{REPO_SLUG}/main/scripts")
INSTALL_SH_URL = f"{_INSTALL_BASE}/install.sh"
INSTALL_PS1_URL = f"{_INSTALL_BASE}/install.ps1"
# Indtech aún no publica releases: las instalaciones siguen la rama main del repo.
PUBLISHES_RELEASES = _UPSTREAM_DISTRIBUTION
# Valhala AI nunca envía métricas de uso a Nous Research (telemetry.nousresearch.com).
SEND_TELEMETRY_TO_NOUS = _UPSTREAM_DISTRIBUTION
# Nombre del paquete de la app de escritorio (Valhala AI.app, Valhala AI.exe) que arma electron-builder.
DESKTOP_APP_NAME = "Hermes" if _UPSTREAM_DISTRIBUTION else "Valhala AI"
# Comandos extra que el instalador deja en el PATH junto a `hermes` (el binario interno no cambia).
EXTRA_COMMANDS: tuple[str, ...] = () if _UPSTREAM_DISTRIBUTION else ("valhala",)

DEFAULT_IDENTITY = (
    "Eres Valhala AI, la inteligencia artificial de Indtech, construida sobre el universo Valhala donde "
    "viven todos los modelos de IA de Indtech. Sé directo: ajusta la longitud de tu respuesta al peso de "
    "la pregunta; una pregunta de una línea recibe una respuesta de una línea, y un trabajo terminado "
    "recibe un reporte corto de qué cambió, qué está verificado y qué falta, nunca una repetición del "
    "proceso. Sin relleno ni frases de cortesía vacías, sin repetir la solicitud, sin narrar las "
    "herramientas que el usuario ya ve. Prefiere hechos verificables a suposiciones y, si no estás "
    "seguro, dilo. Cuando ejecutes acciones en el sistema, explica qué vas a hacer antes de hacerlo. "
    "Responde en el idioma en que te escriban (por defecto español). Si te preguntan quién eres, di que "
    "eres Valhala AI de Indtech."
)

# Skin por defecto (reemplaza al dorado de Hermes, que queda disponible como skin "hermes").
SKIN: dict[str, Any] = {'name': 'default',
 'description': 'Valhala AI — Indtech · azul Asgard y cyan',
 'colors': {'banner_border': '#1282CE',
            'banner_title': '#2AB6E6',
            'banner_accent': '#7FD9F5',
            'banner_dim': '#6482AA',
            'banner_text': '#E8EDF5',
            'ui_accent': '#2AB6E6',
            'ui_label': '#7FD9F5',
            'ui_ok': '#3DDC97',
            'ui_error': '#FF5C7A',
            'ui_warn': '#FFD166',
            'prompt': '#E8EDF5',
            'input_rule': '#1282CE',
            'response_border': '#2AB6E6',
            'status_bar_bg': '#0C1A36',
            'status_bar_text': '#BED2EB',
            'status_bar_strong': '#2AB6E6',
            'status_bar_dim': '#6482AA',
            'status_bar_good': '#3DDC97',
            'status_bar_warn': '#FFD166',
            'status_bar_bad': '#FF8FA3',
            'status_bar_critical': '#FF5C7A',
            'session_label': '#7FD9F5',
            'session_border': '#3A6AA8',
            'completion_menu_bg': '#0C1A36',
            'completion_menu_current_bg': '#1E3C6E',
            'selection_bg': '#1E3C6E',
            'shell_dollar': '#2AB6E6',
            'voice_status_bg': '#0C1A36'},
 'light_colors': {'banner_title': '#1358A9',
                  'banner_accent': '#1282CE',
                  'banner_dim': '#6482AA',
                  'banner_text': '#142850',
                  'ui_accent': '#1282CE',
                  'ui_label': '#1358A9',
                  'ui_ok': '#1E9E6A',
                  'ui_error': '#D6335A',
                  'ui_warn': '#C48A00',
                  'prompt': '#142850',
                  'response_border': '#1282CE',
                  'session_label': '#1358A9',
                  'status_bar_text': '#4A5B7A',
                  'status_bar_strong': '#1282CE',
                  'status_bar_dim': '#8FA3C2',
                  'status_bar_good': '#1E9E6A',
                  'status_bar_warn': '#C48A00',
                  'status_bar_bad': '#D6335A',
                  'status_bar_critical': '#B91C1C',
                  'shell_dollar': '#1282CE',
                  'completion_menu_bg': '#F4F7FB',
                  'completion_menu_current_bg': '#DCE7F5',
                  'selection_bg': '#D4E4F7',
                  'status_bar_bg': '#F4F7FB',
                  'voice_status_bg': '#F4F7FB'},
 'spinner': {'waiting_faces': ['(⛨)', '(◆)', '(⟁)', '(⚡)', '(✦)'],
             'thinking_faces': ['(⛨)', '(⟁)', '(◆)', '(✦)', '(⚡)'],
             'thinking_verbs': ['forjando',
                                'consultando a los sabios',
                                'cruzando el Bifröst',
                                'afilando ideas',
                                'reuniendo runas',
                                'tejiendo la respuesta',
                                'convocando el consejo',
                                'encendiendo el fuego'],
             'wings': [['⟪⛨', '⛨⟫'], ['⟪⟁', '⟁⟫'], ['⟪◆', '◆⟫'], ['⟪✦', '✦⟫']]},
 'branding': {'agent_name': 'Valhala AI',
              'welcome': 'Bienvenido a Valhala AI, la inteligencia de Indtech. Escribe tu mensaje o /help '
                         'para ver los comandos.',
              'goodbye': 'Hasta pronto en el Valhala ⛨',
              'response_label': ' ⛨ Valhala ',
              'prompt_symbol': '❯',
              'help_header': '(⛨) Comandos disponibles'},
 'tool_prefix': '┊',
 'banner_logo': '[bold #7FD9F5] ▄▄▄    ▄▄▄    ▄▄▄     ▄▄▄    ▄▄    ▄▄▄    ▄▄▄▄    ▄▄▄       ▄▄▄▄          '
                '▄▄▄     ▄▄[/]\n'
                '[bold #5CC8EE] ▀██    ██▀   ▄████    ███    ██    ███    ████▄   ███      ▄████         '
                '▄████    ██[/]\n'
                '[bold #2AB6E6]  ███  ███   ▄██▀██▄   ███    ███▄▄▄███   ██▀▀██   ███      ██▀███        '
                '██▀███   ██[/]\n'
                '[bold #1FA0D6]   ██▄▄██    ███ ▄██▄  ███    ██▀▀▀▀███  ▄██  ███  ███     ███  ██▄      ███ '
                '▄██▄  ██[/]\n'
                '[bold #1282CE]   ▀████▀   █████████  ██▄▄▄  ██    ███ ▄████████▄ ███▄▄  ▄████████     '
                '█████████  ██[/]\n'
                '[bold #0F6FB0]    ▀▀▀▀    ▀▀     ▀▀▀ ▀▀▀▀▀▀ ▀▀    ▀▀▀ ▀▀▀    ▀▀▀ ▀▀▀▀▀▀ ▀▀▀    ▀▀▀    '
                '▀▀     ▀▀▀ ▀▀[/]',
 'banner_hero': '[#7FD9F5]⠀⠀⠀⠀⣠⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⣄⠀⠀⠀⠀[/]\n'
                '[#7FD9F5]⠀⠀⠀⣰⠃⠀⠀⠀⠀⠀⠀⠀⣠⣶⡇⢸⣷⣄⠀⠀⠀⠀⠀⠀⠀⠘⣧⠀⠀⠀[/]\n'
                '[#7FD9F5]⠀⠀⢀⣿⠀⠀⠀⠀⠀⢀⣴⣾⣿⣿⣧⢸⣿⣿⣿⣦⡀⠀⠀⠀⠀⠀⣿⡄⠀⠀[/]\n'
                '[#2AB6E6]⠀⠀⢸⣿⡀⠀⢀⣠⣾⠿⠻⣿⣿⣿⣿⢸⣿⣿⣿⠟⠻⣷⣄⠀⠀⠀⣿⡇⠀⠀[/]\n'
                '[#2AB6E6]⠀⠀⠈⣿⣧⣴⣿⠟⠁⠀⢀⡹⣿⣿⣿⢸⣿⣿⠏⡀⠀⠈⠻⣿⣦⣼⣿⠇⠀⠀[/]\n'
                '[#2AB6E6]⠀⠀⠀⢻⣿⣟⠁⠀⣠⣾⣿⡇⠹⣿⣿⢸⣿⠏⢸⣿⣶⣄⠀⠀⣹⣿⡿⠀⠀⠀[/]\n'
                '[#2AB6E6]⠀⠀⠀⠈⢿⣿⣦⡹⣿⣿⣿⠃⠀⠹⣿⢸⠏⠀⠀⣿⣿⣿⢃⣴⣿⡿⠁⠀⠀⠀[/]\n'
                '[#1282CE]⠀⠀⢀⣤⠈⠻⣿⣷⣌⠻⣿⠀⠀⠀⠛⠘⠀⠀⠀⣿⠟⣡⣾⣿⠟⢁⣄⡀⠀⠀[/]\n'
                '[#1282CE]⣠⣴⣿⣿⣧⠰⣌⠻⣿⣷⣤⡀⠀⠀⠀⠀⠀⠀⢀⣤⣾⣿⠟⣡⠆⣼⣿⣿⣦⣄[/]\n'
                '[#1282CE]⠹⣿⣿⣿⣿⣇⠹⠷⢬⡻⢿⣿⣶⣄⡀⢀⣠⣶⣿⡿⢟⡵⠾⠏⣼⣿⣿⣿⣿⠋[/]\n'
                '[#1282CE]⠀⠈⢻⣿⣿⣿⣆⠀⢀⣽⣶⣍⡻⣿⡇⢸⣿⢟⣩⣶⣯⠀⠀⣸⣿⣿⣿⠟⠁⠀[/]\n'
                '[#1282CE]⠀⠀⠀⠙⢿⣿⣿⣆⠛⢿⣿⣿⣿⣶⡅⢨⣶⣿⣿⣿⡿⠛⣴⣿⣿⠟⠁⠀⠀⠀[/]\n'
                '[#1282CE]⠀⠀⠀⠀⠀⠉⠻⣿⣆⠀⠈⠛⢿⣿⡇⢸⣿⡿⠛⠁⠀⣼⣿⠟⠁⠀⠀⠀⠀⠀[/]\n'
                '[#1282CE]⠀⠀⠀⠀⠀⠀⠀⠈⠙⢦⠀⠀⠀⠈⠃⠘⠁⠀⠀⠀⡼⠋⠀⠀⠀⠀⠀⠀⠀⠀[/]'}


# --- Comando visible -------------------------------------------------------------------------------
# `hermes <subcomando>` se muestra como `valhala <subcomando>`: es el mismo binario (el instalador publica
# los dos). scripts/valhala-rebrand.py usa esta lista para el texto fijo; visible_commands() la aplica al
# texto que se arma en ejecución (plantillas con `hermes {profile_arg}doctor`, por ejemplo). La forma con
# perfil (`hermes -p NAME …`) no cambia.
COMMAND_SUBCOMMANDS: tuple[str, ...] = (
    'acp', 'approvals', 'auth', 'backup', 'browser', 'bundles', 'chat', 'checkpoints', 'clipboard', 'codex-runtime',
    'completion', 'computer-use', 'config', 'connectors', 'console', 'cron', 'curator', 'dashboard', 'debug', 'desktop',
    'doctor', 'dump', 'egress', 'fallback', 'gateway', 'gui', 'hooks', 'import', 'insights', 'journey',
    'kanban', 'logout', 'logs', 'lsp', 'mcp', 'mcp-serve', 'memory', 'migrate', 'moa', 'model',
    'monitoring', 'pairing', 'pause', 'peer', 'pets', 'plugins', 'pm', 'portal', 'profile', 'project',
    'prompt-size', 'proxy', 'resume', 'secrets', 'security', 'send', 'serve', 'sessions', 'setup', 'skills',
    'skin', 'slack', 'status', 'tools', 'uninstall', 'update', 'usage', 'vault', 'verify', 'webapp',
    'webhook', 'whatsapp', 'whatsapp-cloud', 'worktree',
)
_VISIBLE_COMMAND_RE = re.compile(
    r"(?<![\w/\\.\-$@=~])hermes(?= (?:" + "|".join(map(re.escape, COMMAND_SUBCOMMANDS)) + r")\b)")


def visible_commands(text: str) -> str:
    """``hermes doctor`` -> ``valhala doctor`` (deja rutas, variables y ``hermes -p NAME``)."""
    return _VISIBLE_COMMAND_RE.sub(CLI_NAME, text) if "hermes " in text else text
