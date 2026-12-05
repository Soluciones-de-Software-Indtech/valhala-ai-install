#!/usr/bin/env python3
"""Valhala AI — repara anclas de la documentación que el rebrand dejó rotas.

El codemod cambia títulos como "## `hermes backup`" por "## `valhala backup`", así que el ancla pasa de
#hermes-backup a #valhala-backup y los enlaces viejos quedan rotos. Este script busca enlaces con un ancla que
no existe en la página destino y prueba la variante con valhala / valhala-ai. Correrlo después del codemod:

    python3 scripts/valhala-fix-anchors.py           (repara)
    python3 scripts/valhala-fix-anchors.py --check   (solo lista)
"""
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / 'website' / 'docs'
LINK = re.compile(r'\]\(([^)\s]*?)#([A-Za-z0-9_\-]+)\)')
HEADING = re.compile(r'^#{1,6}\s+(.*?)\s*$', re.MULTILINE)
EXPLICIT = re.compile(r'\{#([A-Za-z0-9_\-]+)\}\s*$')


def slug(text: str) -> str:
    m = EXPLICIT.search(text)
    if m:
        return m.group(1)
    text = re.sub(r'<[^>]+>', '', text)
    text = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text).lower()
    text = re.sub(r'[^\w\- ]', '', text)
    return text.replace(' ', '-')


def anchors(page: Path) -> set[str]:
    text = re.sub(r'```.*?```', '', page.read_text(encoding='utf-8'), flags=re.DOTALL)
    found, seen = set(), {}
    for h in HEADING.findall(text):
        s = slug(h)
        n = seen.get(s, 0)
        seen[s] = n + 1
        found.add(s if n == 0 else f'{s}-{n}')
    found.update(re.findall(r'<a (?:id|name)="([^"]+)"', text))
    return found


def target(src: Path, path: str) -> Path | None:
    if not path:
        return src
    if path.startswith(('http:', 'https:', 'pathname:')):
        return None
    base = DOCS if path.startswith('/') else src.parent
    p = (base / path.lstrip('/')).resolve()
    for cand in (p, p.with_suffix('.md'), p.with_suffix('.mdx'), p / 'index.md', p / 'index.mdx'):
        if cand.is_file() and cand.suffix in ('.md', '.mdx'):
            return cand
    return None


def main() -> None:
    check = '--check' in sys.argv
    cache: dict[Path, set[str]] = {}
    fixed = 0
    for src in sorted(DOCS.rglob('*.md*')):
        text = src.read_text(encoding='utf-8')

        def repl(m: re.Match) -> str:
            nonlocal fixed
            path, anchor = m.group(1), m.group(2)
            if 'hermes' not in anchor:
                return m.group(0)
            page = target(src, path)
            if page is None:
                return m.group(0)
            ids = cache.setdefault(page, anchors(page))
            if anchor in ids:
                return m.group(0)
            for new in (anchor.replace('hermes-desktop', 'valhala-ai').replace('hermes-agent', 'valhala-ai'),
                        anchor.replace('hermes', 'valhala'), anchor.replace('hermes', 'valhala-ai')):
                if new in ids:
                    fixed += 1
                    print(f'{src.relative_to(DOCS)}: #{anchor} -> #{new}')
                    return f']({path}#{new})'
            return m.group(0)

        new_text = LINK.sub(repl, text)
        if new_text != text and not check:
            src.write_text(new_text, encoding='utf-8')
    print(f'{"would fix" if check else "fixed"} {fixed} anchors')


if __name__ == '__main__':
    main()
