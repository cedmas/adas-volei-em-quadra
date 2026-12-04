#!/usr/bin/env bash
# Baixa as fotos do projeto (Lovable Assets) para uma pasta que o nginx serve
# no mesmo caminho que a página pede: /__l5e/assets-v1/<id>/<arquivo>.
# Só baixa o que ainda não existe, então pode rodar quantas vezes quiser.
set -euo pipefail

APP_DIR="${APP_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
ASSETS_DIR="${ASSETS_DIR:-/var/www/adas-assets}"
SITE_URL="${SITE_URL:-https://adas-volei-em-quadra.lovable.app}"

cd "$APP_DIR"
for f in src/assets/*.asset.json; do
  url=$(node -p "require('./$f').url")
  destino="$ASSETS_DIR$url"
  if [ -s "$destino" ]; then
    echo "ok (já existe)  $url"
    continue
  fi
  mkdir -p "$(dirname "$destino")"
  curl -fsSL "$SITE_URL$url" -o "$destino.tmp"
  mv "$destino.tmp" "$destino"
  echo "baixado         $url"
done

# O nginx roda como outro usuário (www-data): garante que ele consiga ler as fotos.
chmod -R a+rX "$ASSETS_DIR"
