#!/usr/bin/env bash
# stillim.dev 배포: GitHub main 을 서버(~/projects/stillim)에 받아 빌드하고 pm2 를 재시작한다.
# 먼저 커밋하고 git push 한 다음 실행. 서버의 .env 와 데이터(~/projects/stillim-data)는 git 에 없어서 그대로 유지된다.
# 사용: bash deploy/deploy.sh
set -euo pipefail

if [ -n "$(git status --porcelain)" ] || [ "$(git rev-parse HEAD)" != "$(git rev-parse @{u})" ]; then
  echo "커밋 안 된 변경이나 push 안 된 커밋이 있어요. 커밋하고 git push 한 뒤 다시 실행하세요." >&2
  exit 1
fi

ssh myserver-deployjun 'set -e
  cd ~/projects/stillim && git pull --ff-only -q && echo "배포: $(git log --oneline -1)"
  npm ci --no-audit --no-fund --loglevel=error >/dev/null
  npm run build 2>&1 | grep -E "Complete!|error" | tail -1
  pm2 restart stillim --update-env >/dev/null && sleep 2
  for p in / /work /about /log /guestbook; do curl -s -o /dev/null -w "  $p HTTP %{http_code}\n" http://127.0.0.1:3280$p; done'
