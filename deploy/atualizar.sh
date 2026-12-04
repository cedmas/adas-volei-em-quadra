#!/usr/bin/env bash
# Publica a versão mais recente: puxa do GitHub, gera o build para Node,
# baixa fotos novas e reinicia o serviço. Use na primeira vez e a cada mudança.
#
# Variáveis opcionais: APP_DIR, SERVICE (padrão: adas), PORT (padrão: 3000).
set -euo pipefail

# Tudo fica dentro de main(): o bash lê a função inteira antes de executar,
# então o "git pull" pode atualizar este próprio arquivo sem quebrar a execução.
main() {
  local APP_DIR="${APP_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
  local SERVICE="${SERVICE:-adas}"
  local PORT="${PORT:-3000}"

  # O instalador do Bun coloca o binário em ~/.bun/bin, fora do PATH de scripts.
  export PATH="$HOME/.bun/bin:$PATH"

  cd "$APP_DIR"
  echo "==> Atualizando código (branch $(git rev-parse --abbrev-ref HEAD))"
  git pull --ff-only

  echo "==> Instalando dependências"
  bun install --frozen-lockfile

  echo "==> Gerando build para Node"
  NITRO_PRESET=node-server bun run build

  echo "==> Fotos"
  "$APP_DIR/deploy/baixar-fotos.sh"

  echo "==> Reiniciando $SERVICE"
  sudo systemctl restart "$SERVICE"
  sleep 2
  curl -fsS -o /dev/null -w "Página respondeu HTTP %{http_code}\n" "http://127.0.0.1:$PORT/"
}

main "$@"
exit
