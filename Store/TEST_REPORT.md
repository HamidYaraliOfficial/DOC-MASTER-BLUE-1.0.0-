# Test report / گزارش تست — DOC MASTER BLUE 1.0.0

**Environment / محیط:** headless Chromium 158 (via @sparticuz/chromium) with Android-phone emulation (UA, touch, 393×851 @2x), the web app served from the same files packed in the APK; Linux container; 2026-12-13.
**Not tested / تست نشده:** a physical Android phone or emulator, the native shell (camera permission dialog, Save/Share dialogs, file chooser), real old WebViews (Chrome 64–90), real paper photos, performance on low-end phones.

Result: **31 / 31 passed.**

| Test | Result | Detail |
|---|---|---|
| [fa] boots | PASS |  |
| [fa] direction | PASS |  |
| [fa] import 2 images -> review | PASS |  |
| [fa] thumbnails valid | PASS |  |
| [fa] signature overlay | PASS |  |
| [fa] PDF exported | PASS |  |
| [fa] doc in library | PASS |  |
| [fa] draft recovery after restart | PASS |  |
| [fa] draft restored (2 pages) | PASS |  |
| [fa] back from settings -> menu | PASS |  |
| [fa] back on home -> exit | PASS |  |
| [fa] no external requests | PASS |  |
| [fa] no JS errors | PASS |  |
| [en] boots | PASS |  |
| [en] direction | PASS |  |
| [en] import 2 images -> review | PASS |  |
| [en] thumbnails valid | PASS |  |
| [en] signature overlay | PASS |  |
| [en] PDF exported | PASS |  |
| [en] doc in library | PASS |  |
| [en] draft recovery after restart | PASS |  |
| [en] draft restored (2 pages) | PASS |  |
| [en] back from settings -> menu | PASS |  |
| [en] back on home -> exit | PASS |  |
| [en] no external requests | PASS |  |
| [en] no JS errors | PASS |  |
| no horizontal overflow 360x640 | PASS |  |
| no horizontal overflow 851x393 | PASS |  |
| no horizontal overflow 640x360 | PASS |  |
| legacy engine (new APIs removed) boots | PASS |  |
| broken app.js -> diagnostic text on screen | PASS |  ERR: Uncaught SyntaxError: Unexpected token ';' @http://localhost:8124/app.js:1 WebView/C |

## Static checks on the APK
- `apksigner verify`: v2 and v3 verified; v1 (JAR) signature files present in META-INF (not verified by apksigner at minSdk 24).
- Certificate owner `CN=Hamid Yarali, OU=DOC MASTER BLUE, O=Hamid Yarali` (not "Android Debug"). Manifest: minSdk 24, targetSdk 34, only CAMERA, no INTERNET, not debuggable, allowBackup=false.
- `assets/www/app.js` inside the APK is byte-identical to the built bundle (SHA-256 compared). ES2018 check (es-check) passed for app.js and boot.js.
- OCR accuracy (CER/WER), PDF encryption, redaction and other modules from the original specification do not exist in 1.0.0, so they were not tested.

## Please test on your phone
Install the APK, then try: scan with camera, import from gallery, crop, filters, sign, export PDF → Save and Share, close the app mid-scan and reopen (draft recovery). If the app stays on the loading screen, send a screenshot of the status text it prints.
