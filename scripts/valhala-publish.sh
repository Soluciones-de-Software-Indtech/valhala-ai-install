#!/usr/bin/env bash
# Valhala AI — publica el código en el repositorio PÚBLICO de instalación.
#
# El desarrollo vive en el repo privado (ramas indtech / main / upstream-main). Los instaladores
# de una línea y `valhala update` leen el repo público valhala-ai-install, que solo recibe una
# foto del árbol de `indtech` por publicación: sin historia de desarrollo, sin ramas. Cada foto
# tiene como padre la anterior, así las instalaciones existentes avanzan con un fast-forward.
#
# Uso:  scripts/valhala-publish.sh [rama]      (por defecto: indtech)
set -euo pipefail

PUBLIC="${VALHALA_PUBLIC_REMOTE:-https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install.git}"
SOURCE="${1:-indtech}"

cd "$(git rev-parse --show-toplevel)"
# El árbol que se publica es el de $SOURCE, con README.valhala.md como README.md (el README.md del repo
# privado es el de Nous: dejarlo intacto evita conflictos en cada merge con upstream).
workdir="$(mktemp -d)"; trap 'rm -rf "$workdir"' EXIT
index="$workdir/index"
GIT_INDEX_FILE="$index" git read-tree "$SOURCE"
GIT_INDEX_FILE="$index" git update-index --cacheinfo "100644,$(git rev-parse "$SOURCE:README.valhala.md"),README.md"
tree="$(GIT_INDEX_FILE="$index" git write-tree)"

parent=""
if git fetch --quiet "$PUBLIC" main 2>/dev/null; then
    parent="$(git rev-parse FETCH_HEAD)"
    if [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
        echo "El repo público ya tiene este código; no hay nada que publicar."
        exit 0
    fi
fi

version="$(git describe --tags --match 'v[0-9]*' "$SOURCE")"
source_sha="$(git rev-parse --short "$SOURCE")"
message="Valhala AI ${version} · $(date -u +%Y-%m-%d) · ${source_sha}"

commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "$message")"
refs=("$commit:refs/heads/main")
# La versión que muestra `valhala --version` sale de la última etiqueta vX.Y.Z alcanzable.
tag="$(git describe --tags --abbrev=0 --match 'v[0-9]*' "$SOURCE")"
if ! git ls-remote --exit-code --tags "$PUBLIC" "refs/tags/$tag" >/dev/null 2>&1; then
    refs+=("$commit:refs/tags/$tag")
fi
git push "$PUBLIC" "${refs[@]}"
echo "Publicado: $message"
