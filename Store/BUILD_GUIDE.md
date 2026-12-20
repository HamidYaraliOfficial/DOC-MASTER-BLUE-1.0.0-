# Build guide / راهنمای ساخت
1. Install: `apt install openjdk-21-jdk-headless aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 nodejs npm python3-pil`
2. `bash scripts/make-keystore.sh ../Keystore` — creates a 4096-bit RSA key (30-year validity), owner `CN=Hamid Yarali, OU=DOC MASTER BLUE, O=Hamid Yarali`. Never commit it. If it is lost, updates are impossible.
3. Export `DMB_KEYSTORE`, `DMB_KS_PASS`, `DX` and run `bash scripts/build-apk.sh`.
4. Version: edit `web/package.json` → `version`. `versionCode = major*10000 + minor*100 + patch` (1.0.0 → 10000). Raise it for every update.
5. Web-only changes: edit `web/src/app.js`, `web/www/app.css`, `web/www/index.html`; the build script re-bundles (esbuild, target chrome61).
6. Tests: `cd tests && npm i puppeteer-core @sparticuz/chromium` then `node mkdocs.mjs && node e2e.mjs` (adjust the absolute paths at the top of the scripts).

Not provided: Gradle project and AAB (not built or tested here). Cafe Bazaar and Myket accept APK uploads.

راهنمای فارسی: مراحل بالا را به همان ترتیب انجام دهید. کلید (`.jks`) و رمز آن را فقط در پوشهٔ خصوصی نگه دارید و دو نسخهٔ پشتیبان بگیرید؛ برای همهٔ آپدیت‌ها باید از همین کلید استفاده شود.
