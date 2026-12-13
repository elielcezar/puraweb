#!/usr/bin/env bash
# Envia o serviço do diagnóstico para a VPS e reinicia.
# Uso (Git Bash, na raiz do projeto): bash diagnostico-api/deploy.sh
set -euo pipefail
cd "$(dirname "$0")"

DESTINO="puraweb-api@212.85.19.190"
SSH=(ssh -i "$HOME/.ssh/puraweb_vps" -o IdentitiesOnly=yes "$DESTINO")

# O .env (chaves e senhas) e os dados (relatórios e contatos) ficam só no servidor
tar czf - --exclude=node_modules --exclude=.env --exclude=dados --exclude=deploy.sh . \
  | "${SSH[@]}" 'mkdir -p ~/app && tar xzf - -C ~/app'

"${SSH[@]}" 'set -e
cd ~/app
PATH="$HOME/.local/node/bin:$PATH" npm ci --omit=dev --no-audit --no-fund
# delete + start (e não reload): o PM2 guarda as variáveis antigas, e uma que
# saiu do ecosystem.config.cjs continuaria valendo
pm2 delete diagnostico >/dev/null 2>&1 || true
pm2 start ecosystem.config.cjs
pm2 save'

echo "Pronto. Logs: ssh -i ~/.ssh/puraweb_vps $DESTINO 'pm2 logs diagnostico --lines 50'"
