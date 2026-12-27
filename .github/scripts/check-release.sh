#!/usr/bin/env bash
# Prüft ein Release (auch einen Entwurf): alle fünf Dateien da, Version richtig, Prüfsummen passen zu latest.yml und latest-linux.yml.
# Aufruf: check-release.sh <Tag> <Version>   (braucht GH_TOKEN und GITHUB_REPOSITORY)
set -euo pipefail
tag="$1"; version="$2"
fail() { echo "::error::$1"; exit 1; }
cd "$(mktemp -d)"
gh release download "$tag" --repo "$GITHUB_REPOSITORY" || fail "Die Dateien von $tag lassen sich nicht laden."
for list in latest.yml latest-linux.yml; do
  [ -f "$list" ] || fail "In $tag fehlt $list."
  tr -d '\r' < "$list" > list.tmp
  grep -qx "version: $version" list.tmp || fail "$list gehört nicht zu Version $version."
  file=$(sed -n 's/^path: //p' list.tmp); hash=$(sed -n 's/^sha512: //p' list.tmp)
  [ -n "$file" ] && [ -f "$file" ] || fail "In $tag fehlt die Datei aus $list: $file"
  [ "$(openssl dgst -sha512 -binary "$file" | base64 -w0)" = "$hash" ] || fail "$file passt nicht zur Prüfsumme in $list."
  echo "Geprüft: $file"
  if [ "$list" = latest.yml ]; then
    [ "$file" = "NEXUS-WOT-CLAN-HUB-$version-Setup.exe" ] || fail "Unerwarteter Name: $file"
    [ -f "$file.blockmap" ] || fail "In $tag fehlt $file.blockmap."
  fi
done
echo "$tag ist vollständig."
