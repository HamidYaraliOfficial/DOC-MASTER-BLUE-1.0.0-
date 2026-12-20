#!/usr/bin/env bash
# Offline-friendly build without Gradle: aapt + javac + dx + zipalign + apksigner (Debian/Ubuntu packages:
# aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-17+/21-jdk-headless, plus Node 18+).
# Required env: DMB_KEYSTORE (path to .jks), DMB_KS_PASS, optional DMB_ALIAS (default docmasterblue).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; B="$ROOT/build"
AJAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
DX="${DX:-dx}"; : "${DMB_KEYSTORE:?set DMB_KEYSTORE}" "${DMB_KS_PASS:?set DMB_KS_PASS}"; ALIAS="${DMB_ALIAS:-docmasterblue}"
VER="$(node -p "require('$ROOT/web/package.json').version")"; IFS=. read -r MA MI PA <<<"$VER"; CODE=$((MA*10000+MI*100+PA))
rm -rf "$B"; mkdir -p "$B/gen" "$B/cls" "$B/assets"
python3 "$ROOT/scripts/make-icons.py"
(cd "$ROOT/web" && npm ci --silent && npm run build --silent)
cp -r "$ROOT/web/www" "$B/assets/www"
aapt package -f -M "$ROOT/android/AndroidManifest.xml" -S "$ROOT/android/res" -A "$B/assets" -I "$AJAR" -J "$B/gen" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "$CODE" --version-name "$VER" -F "$B/base.apk"
javac -nowarn -source 8 -target 8 -bootclasspath "$AJAR" -d "$B/cls" $(find "$ROOT/android/src" "$B/gen" -name '*.java') 2>&1 | grep -v "^Note\|warning" || true
"$DX" --dex --output="$B/classes.dex" "$B/cls"
(cd "$B" && aapt add base.apk classes.dex >/dev/null)
zipalign -f -p 4 "$B/base.apk" "$B/aligned.apk"
OUT="$ROOT/dist/docmasterblue-$VER-release.apk"; mkdir -p "$ROOT/dist"
apksigner sign --ks "$DMB_KEYSTORE" --ks-key-alias "$ALIAS" --ks-pass env:DMB_KS_PASS --key-pass env:DMB_KS_PASS \
  --min-sdk-version 24 --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out "$OUT" "$B/aligned.apk"
CERT="$(apksigner verify --verbose --print-certs "$OUT")"; echo "$CERT" | head -12
echo "$CERT" | grep -qi "Android Debug" && { echo "FAIL: debug certificate"; exit 1; }
echo "$CERT" | grep -q "v2 scheme (APK Signature Scheme v2): true" || { echo "FAIL: v2 missing"; exit 1; }
sha256sum "$OUT" | tee "$OUT.sha256"; echo "OK -> $OUT (versionCode $CODE)"
