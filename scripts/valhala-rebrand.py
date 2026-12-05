"""Valhala AI: re-runnable rebrand of user-visible "Hermes" prose outside the desktop renderer.

Run after every upstream merge:   python scripts/valhala-rebrand.py          (rewrites files)
                                  python scripts/valhala-rebrand.py --check  (lists what is left)

Only prose is touched (plus the ☤ symbol, which becomes ⛨). "Hermes" stays when it is a value or a path ('Hermes', Hermes.app,
/Hermes, X-Hermes-Id, Hermes_Gateway), a model name (Hermes 3, Nous Hermes), or the Nous
service "Hermes Cloud". The desktop renderer (apps/desktop/src) is branded at runtime by
src/valhala/dom-brand.ts and is not rewritten here.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMMAND_NAME = 'valhala'
PRODUCT = 'Valhala AI'
SYMBOL = ('☤', '⛨')  # Hermes' caduceus → Valhala's shield (hermes_cli/valhala_brand.SYMBOL)

ROOTS = ['agent', 'gateway', 'plugins', 'tools', 'hermes_cli', 'locales', 'ui-tui/src', 'web/src', 'web/index.html',
         'apps/desktop/electron', 'scripts/install.sh', 'scripts/install.ps1', 'scripts/install.cmd', 'SOUL.md',
         'tests', 'cli.py', 'run_agent.py', 'acp_adapter', 'approval', 'bots', 'browser', 'cron', 'hermes_agent',
         'hermes_platform', 'persistence', 'pm', 'providers', 'session_rules', 'speech', 'terminal_backends',
         'tui_gateway', 'utils', 'website/docs', 'website/src', 'website/sidebars.ts',
         'website/scripts/extract-plugins.py', 'website/scripts/extract-skills.py', 'ui-tui/scripts',
         'scripts/gen_plugin_api_docs.py', 'scripts/gen_gateway_command_parity.py']  # genera website/docs/.../public-api.md: su plantilla también va con la marca
SUFFIXES = {'.mdx', '.py', '.ts', '.tsx', '.mjs', '.cjs', '.js', '.yaml', '.yml', '.html', '.md', '.sh', '.ps1', '.cmd', '.json'}
SKIP_PARTS = {'node_modules', 'dist', 'build', '__pycache__', '.venv', 'fixtures', 'cassettes', 'snapshots', '__snapshots__'}
SKIP_FILES = {'hermes_cli/valhala_brand.py', 'hermes_cli/default_soul.py', 'agent/vault_keychain.py',
              'scripts/valhala-rebrand.py',
              # Pruebas de la distribución de upstream (corren con VALHALA_UPSTREAM_DISTRIBUTION=1)
              # o de nombres que la app y los scripts de Nous conservan.
              'tests/hermes_cli/test_gui_command.py',
              'tests/hermes_cli/test_desktop_build_lock.py',
              'tests/hermes_cli/test_desktop_profile_launch.py',
              'tests/hermes_cli/test_desktop_swap_crash_recovery.py',
              'tests/scripts/test_release_canary_git.py',
              'tests/gateway/test_buzz_mention_resolution.py',
              'tests/scripts/test_release_artifacts.py',
              'tests/scripts/test_release_entrypoint.py',
              'tests/scripts/test_per_arch_msixbundle.py',
              'tests/hermes_cli/test_gateway_migrate_backends_windows.py',
              'tests/skills/test_google_workspace_setup_deps.py',
              'tests/hermes_cli/test_projects_db.py',
              # Testimonios reales de la comunidad de Hermes Agent: no se reescriben.
              'website/src/data/userStories.json',
              'website/src/components/UserStoriesCollage/index.tsx',
              'website/docs/user-stories.mdx',
              }

WORD = re.compile(r'\bHermes\b')
# Phrases about Nous' Hermes *models*, which keep their name.
KEEP = ('Nous Research — Hermes model family', "# Hermes models aren't reliable",
        'Hermes Agent Canary.app', 'documentation of Hermes Agent (the', 'SOUL: you are Hermes', 'serves anonymous Hermes Agent accounts', 'You are Hermes Agent, an intelligent',
        'find_project_by_name("tok", "Hermes Agent")', 'dorado de Hermes',
        # Atribución a Nous: el motor y sus plugins Labs conservan su nombre.
        'Hermes Labs', 'built on Hermes Agent', 'open-source Hermes Agent', 'sobre **Hermes Agent**',
        'nombres técnicos de Hermes', 'mejoras de Hermes Agent',
        '| Author | Hermes Agent', 'ported to Hermes Agent by Nous')  # nombre de bundle heredado en pruebas
# Nous Portal has a page called "Hermes Agent" (remote spending, billing): it keeps its name.
PORTAL_BEFORE = (r"(?:page|página|pagina|leathanach|صفحة|странице|сторінці|portal's|portaldaki|portál|"
                 r"ポータルの|포털의|门户的|入口網站的|Portal 的|portaal se)\s+(?:de\s+)?")
PORTAL_AFTER = r"(?:\s+page|\s+ページ|\s+페이지|\s+頁面|\s+页面|\s+sayfa|\s+oldal|-bladsy|-blad)"
PATHLIKE = set('/\\._@-]|')  # ] y | : dentro de expresiones regulares

# Comandos que se muestran al usuario: `hermes gateway status` -> `valhala gateway status`. El binario
# `hermes` sigue existiendo (y `valhala` se publica a su lado), así que solo cambia lo que se ve.
# La lista vive en hermes_cli/valhala_brand.py (también la usa visible_commands() en ejecución).
def _brand_subcommands() -> tuple[str, ...]:
    import importlib.util
    spec = importlib.util.spec_from_file_location('_valhala_brand', ROOT / 'hermes_cli' / 'valhala_brand.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.COMMAND_SUBCOMMANDS


SUBCOMMANDS = _brand_subcommands()
# Archivos donde `hermes <comando>` se ejecuta (scripts de servicio) o es una ortografía vieja que se detecta.
COMMAND_SKIP_FILES = {'hermes_cli/service_manager.py', 'hermes_cli/left_core_migration/rows.py',
                      # Pruebas de comandos que se ejecutan de verdad (servicios, reinicios, procesos lanzados).
                      'tests/hermes_cli/test_service_manager.py', 'tests/gateway/test_restart_drain.py',
                      'tests/hermes_cli/test_update_stale_dashboard.py', 'tests/hermes_cli/test_serve_runtime_inventory.py'}
COMMAND = re.compile(r"(?<![\w/\\.\-$@=~])hermes(?= (?:" + "|".join(map(re.escape, SUBCOMMANDS)) + r")\b)")

# Documentación: los instaladores y los reportes de Nous pasan a los de Indtech.
_PUBLIC = 'Soluciones-de-Software-Indtech/valhala-ai-install'
DOCS_URLS = (
    ('https://hermes-agent.nousresearch.com/install.sh', f'https://raw.githubusercontent.com/{_PUBLIC}/main/scripts/install.sh'),
    ('https://hermes-agent.nousresearch.com/install.ps1', f'https://raw.githubusercontent.com/{_PUBLIC}/main/scripts/install.ps1'),
    ('https://hermes-agent.nousresearch.com/install.cmd', f'https://raw.githubusercontent.com/{_PUBLIC}/main/scripts/install.cmd'),
    ('https://github.com/NousResearch/hermes-agent/issues', f'https://github.com/{_PUBLIC}/issues'),
)


def _replace(text: str, rel: str = '') -> tuple[str, int]:
    for i, phrase in enumerate(KEEP):
        text = text.replace(phrase, f'\x00KEEP{i}\x00')
    result, n = _rebrand(text)
    if rel.startswith('website/'):
        for old_url, new_url in DOCS_URLS:
            c = result.count(old_url)
            result, n = result.replace(old_url, new_url), n + c
    if rel not in COMMAND_SKIP_FILES:
        result, c = COMMAND.subn(COMMAND_NAME, result)
        n += c
    for i, phrase in enumerate(KEEP):
        result = result.replace(f'\x00KEEP{i}\x00', phrase)
    return result, n


def _rebrand(text: str) -> tuple[str, int]:
    out, last, n = [], 0, 0
    for m in WORD.finditer(text):
        s, e = m.start(), m.end()
        prev = text[s - 1] if s else ''
        nxt = text[e] if e < len(text) else ''
        after = text[e:e + 12]
        if prev in PATHLIKE or nxt in '-_/@\\|':
            continue
        if nxt == '.' and e + 1 < len(text) and text[e + 1].isalnum():
            continue  # Hermes.app, Hermes.exe
        if prev in '"\'`' and nxt == prev:
            continue  # a quoted token is a value, not prose
        if re.match(r'[ -]?\d', after) or after.startswith(' Cloud') or text[max(0, s - 5):s] == 'Nous ':
            continue  # model names and the Nous cloud service
        end, repl = e, PRODUCT
        two = re.match(r' (Agent|Desktop)(?![A-Za-z0-9])(?![_./@]\w)', after)  # «Agent를» (coreano) también cuenta
        if two:
            end = e + len(two.group(0))
        if re.search(PORTAL_BEFORE + '$', text[max(0, s - 25):s]) or re.match(PORTAL_AFTER, text[end:end + 10]):
            continue  # the "Hermes Agent" page of Nous Portal keeps its name
        if text[end:end + 2] in ("'s", '’s'):
            repl, end = PRODUCT + text[end] + 's', end + 2
        elif text[end:end + 1] in ("'", '’') and text[end + 1:end + 2] in (' ', '\n', ''):
            line = text[text.rfind('\n', 0, s) + 1:s]
            if text[end] == "'" and line.count("'") % 2:
                pass  # the apostrophe closes a '...' string: leave it alone
            else:
                repl, end = PRODUCT + text[end] + 's', end + 1
        out.append(text[last:s] + repl)
        last, n = end, n + 1
    out.append(text[last:])
    result = ''.join(out)
    glyphs = result.count(SYMBOL[0])
    return result.replace(*SYMBOL), n + glyphs


def files():
    for f in sorted(ROOT.glob('*.py')):  # módulos sueltos en la raíz (hermes_state.py, cli.py...)
        if f.name not in ROOTS and f.name not in SKIP_FILES:
            yield f, f.name
    for root in ROOTS:
        p = ROOT / root
        cands = [p] if p.is_file() else (p.rglob('*') if p.is_dir() else [])
        for f in cands:
            rel = f.relative_to(ROOT).as_posix()
            if rel.startswith('website/docs/manual/'):  # manual en español escrito a mano: ya dice lo que debe
                continue
            if f.is_file() and f.suffix in SUFFIXES and rel not in SKIP_FILES and not SKIP_PARTS & set(f.parts):
                yield f, rel


def main() -> None:
    check = '--check' in sys.argv
    total, touched = 0, 0
    for f, rel in files():
        try:
            text = f.read_bytes().decode('utf-8')
        except UnicodeDecodeError:
            continue
        new, n = _replace(text, rel)
        if n:
            total += n
            touched += 1
            if check:
                print(f'{rel}: {n}')
            else:
                f.write_bytes(new.encode('utf-8'))
    print(f'{"would change" if check else "changed"} {total} mentions in {touched} files')
    if check and total:
        sys.exit(1)


if __name__ == '__main__':
    main()
