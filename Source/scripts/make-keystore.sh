#!/usr/bin/env bash
# Creates a NEW private release key for this app. Keep it OUT of Git. Losing it = no more updates.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${1:-$ROOT/../Keystore}"; mkdir -p "$DIR"
[ -e "$DIR/docmasterblue-release.jks" ] && { echo "Keystore already exists: $DIR"; exit 1; }
PASS="$(head -c 24 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 24)"
keytool -genkeypair -keystore "$DIR/docmasterblue-release.jks" -alias docmasterblue -keyalg RSA -keysize 4096 \
  -validity 10950 -storepass "$PASS" -keypass "$PASS" -dname "CN=Hamid Yarali, OU=DOC MASTER BLUE, O=Hamid Yarali"
cat > "$DIR/KEYSTORE_INFO.txt" <<INFO
*** CONFIDENTIAL - NEVER COMMIT OR SHARE / محرمانه - هرگز منتشر نکنید ***
File: docmasterblue-release.jks
Alias: docmasterblue
Store/Key password: $PASS
Owner: CN=Hamid Yarali, OU=DOC MASTER BLUE, O=Hamid Yarali
Every future update MUST be signed with this same key. Back it up in two safe places.
INFO
echo "Created in $DIR"
