#!/bin/sh
# usage: scripts/release.sh <staging|live>
set -eu
case "$1" in staging|live) ;; *) echo "usage: $0 <staging|live>" >&2; exit 1 ;; esac
docker build -t registry.example/price-sync:latest .
docker push registry.example/price-sync:latest
ssh "deploy@$1.example" 'docker pull registry.example/price-sync:latest && docker restart price-sync'
