#!/usr/bin/env bash
# 一键发布：build → tar → workbench 上传 ECS → 解包到 nginx web root → reload → 逐页校验。
# 流程与 deploy/README.md 一致（阿里云 ECS cn-shanghai，workbench 通道）；
# 服务器现状、nginx 配置与回滚说明见 deploy/README.md。
set -euo pipefail

INSTANCE=i-uf6246wjhfoc56ne2gls
WEBROOT=/var/www/jiandou-projects-site
TAR=/tmp/flashxlab-site.tar.gz

npm run build

# COPYFILE_DISABLE 防止 macOS 的 ._ 文件进包
COPYFILE_DISABLE=1 tar czf "$TAR" -C dist .
workbench upload "$TAR" /tmp/ -i "$INSTANCE" -f
workbench exec -i "$INSTANCE" -c "
set -e
rm -rf $WEBROOT/*
tar xzf $TAR -C $WEBROOT
chown -R www-data:www-data $WEBROOT
nginx -t && systemctl reload nginx
"

for p in "" mimi/ mina/ midou-ui/; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://flashxlab.com/$p")
  [ "$code" = 200 ] || { echo "✗ https://flashxlab.com/$p → $code"; exit 1; }
  echo "✓ https://flashxlab.com/$p 200"
done
echo "✓ 已发布 https://flashxlab.com"