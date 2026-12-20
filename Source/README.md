<div align="center">

<img src="assets/logo-512.png" width="128" alt="DOC MASTER BLUE logo">

# DOC MASTER BLUE
### Smart Document Scanner & PDF Maker · اسکنر هوشمند اسناد و ساخت PDF

*All your documents, smart, safe and always at hand. · تمام اسناد تو، یکجا، هوشمند، امن و همیشه در دسترس.*

**Developers / سازندگان: Hamid Yarali & Hamed Yarali — حمید یارعلی و حامد یارعلی**

`Android 7.0+` · `Offline` · `No ads` · `Only CAMERA permission` · `v1.0.0`

</div>

---

## 🇬🇧 English

### What it is
DOC MASTER BLUE turns your phone into a pocket scanner. Scan pages with the camera or import photos, straighten and clean them,
sign them, and export one PDF. Everything runs **offline** on the device. The app has **no internet permission**, no ads and no accounts.

### Screenshots
<p align="center">
<img src="screenshots/store-en-01.png" width="48%"> <img src="screenshots/store-en-02.png" width="48%"><br>
<img src="screenshots/store-en-03.png" width="48%"> <img src="screenshots/store-en-04.png" width="48%"><br>
<img src="screenshots/store-en-05.png" width="48%"> <img src="screenshots/store-en-06.png" width="48%"><br>
<img src="screenshots/store-en-07.png" width="48%"> <img src="screenshots/store-en-08.png" width="48%">
</p>

*Screenshots are rendered from the real app UI running in a desktop browser engine at phone size, with sample documents — they are not photos of a physical phone.*

### Features (v1.0.0)
- Live camera scanner with multi-page capture; import images from the gallery
- Approximate edge detection and manual four-corner crop
- Filters: Original, Auto levels, adaptive Black & White, Gray; rotate, reorder, delete pages
- Draw a signature, drag and resize it, burn it into the page
- Export PDF (A4 / Letter / fit-to-image, three quality levels) and Save or Share it with standard Android dialogs
- Local library, automatic draft recovery after the app is closed
- Persian (RTL) and English (LTR) UI; light, dark and system themes

**Not included yet (roadmap):** OCR and searchable PDF, editing/merging/splitting existing PDFs, PDF passwords, redaction, annotations,
document intelligence, encrypted vault and app lock, backup, print studio, DOCX conversion. See [docs/FEATURES.md](docs/FEATURES.md).
An image signature is **not** a certificate-based digital signature.

### Install
Download `releases/docmasterblue-1.0.0-release.apk`, allow installs from your file manager if asked, and open it. Requires Android 7.0 (API 24) or newer.
Check the file with the `.sha256` next to it. Signed with a private release key (APK Signature Scheme v1+v2+v3).

### Build
Requirements: Node 18+, JDK 17+ and the packages `aapt apksigner zipalign dalvik-exchange android-sdk-platform-23` (Debian/Ubuntu).
```bash
bash scripts/make-keystore.sh ../Keystore            # once; keep the key private and backed up
export DMB_KEYSTORE=../Keystore/docmasterblue-release.jks
export DMB_KS_PASS='<password from KEYSTORE_INFO.txt>'
export DX=/usr/lib/android-sdk/build-tools/debian/dx
bash scripts/build-apk.sh                            # -> dist/docmasterblue-<version>-release.apk
```
The build fails if the APK would be signed with a debug certificate or without the v2 signature. More: [docs/BUILD_GUIDE.md](docs/BUILD_GUIDE.md).

### Architecture
A single-Activity Android **WebView shell** (Java, no third-party libraries) serves the web app from `assets/www` over the virtual origin
`https://appassets.androidplatform.net/` and blocks every other network request. The web app is plain HTML/CSS/JS (bundled by esbuild for Chrome 61+ WebViews):
canvas image processing, a hand-written PDF writer, IndexedDB storage. Native bridge: Android file picker, camera permission, Save (Storage Access Framework) and Share (Sharesheet + a tiny read-only ContentProvider).
```
android/   manifest, resources, MainActivity (WebView shell), FileProv
web/       src/app.js (source) → www/ (index.html, app.css, boot.js, app.js bundle)
scripts/   build-apk.sh, make-keystore.sh, make-icons.py
tests/     end-to-end browser tests and store-image generator
docs/      privacy policy, features, build guide, store texts, test report
```

### Privacy
No network access, no analytics, data stays on the device. See [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md).

### Testing
Automated end-to-end tests run in headless Chromium with phone emulation. They have **not** been run on a physical Android phone; see [docs/TEST_REPORT.md](docs/TEST_REPORT.md).

### License & contributing
MIT — see [LICENSE](LICENSE). The APK bundles no third-party runtime libraries. Issues and pull requests are welcome.

---

## 🇮🇷 فارسی

<div dir="rtl">

### معرفی
«داک مستر بلو» گوشی شما را به یک اسکنر جیبی تبدیل می‌کند. صفحه‌ها را با دوربین اسکن کنید یا عکس وارد کنید، آن‌ها را اصلاح و پاکیزه کنید،
امضا بزنید و یک PDF بگیرید. همه‌چیز **آفلاین** روی خود دستگاه انجام می‌شود. برنامه **مجوز اینترنت ندارد**، تبلیغ ندارد و حساب کاربری نمی‌خواهد.

### تصاویر
<p align="center">
<img src="screenshots/store-fa-01.png" width="48%"> <img src="screenshots/store-fa-02.png" width="48%"><br>
<img src="screenshots/store-fa-03.png" width="48%"> <img src="screenshots/store-fa-04.png" width="48%"><br>
<img src="screenshots/store-fa-05.png" width="48%"> <img src="screenshots/store-fa-06.png" width="48%"><br>
<img src="screenshots/store-fa-07.png" width="48%"> <img src="screenshots/store-fa-08.png" width="48%">
</p>

*تصاویر از رابط واقعی برنامه در اندازهٔ گوشی و با اسناد نمونه ساخته شده‌اند (شبیه‌سازی هستند، نه عکس از گوشی واقعی).*

### امکانات (نسخهٔ ۱٫۰٫۰)
- اسکنر زندهٔ دوربین با ثبت چندصفحه‌ای و وارد کردن تصویر از گالری
- تشخیص تقریبی لبه و برش دستی چهار گوشه
- فیلترها: اصلی، خودکار، سیاه‌وسفید تطبیقی، خاکستری؛ چرخش، جابه‌جایی و حذف صفحه
- کشیدن امضا، جابه‌جایی، تغییر اندازه و ثبت روی صفحه
- خروجی PDF (A4 / Letter / هم‌اندازه با تصویر، سه سطح کیفیت) و ذخیره یا اشتراک‌گذاری با پنجره‌های استاندارد اندروید
- کتابخانهٔ محلی و بازیابی خودکار پیش‌نویس پس از بسته‌شدن برنامه
- رابط فارسی (راست‌به‌چپ) و انگلیسی؛ تم روشن، تیره و سیستم

**هنوز شامل نیست (نقشهٔ راه):** OCR و PDF قابل جست‌وجو، ویرایش/ادغام/تقسیم PDFهای موجود، رمز PDF، Redaction، حاشیه‌نویسی،
تحلیل هوشمند سند، گاوصندوق رمزگذاری‌شده و قفل برنامه، پشتیبان‌گیری، چاپ، تبدیل DOCX. جزئیات: [docs/FEATURES.md](docs/FEATURES.md).
امضای تصویری، **امضای دیجیتال گواهی‌محور نیست**.

### نصب
فایل `releases/docmasterblue-1.0.0-release.apk` را دانلود و باز کنید (در صورت درخواست، اجازهٔ نصب از مدیر فایل را بدهید). حداقل اندروید ۷٫۰ لازم است.
سلامت فایل را با `.sha256` کنار آن بررسی کنید. APK با کلید ریلیز اختصاصی امضا شده است (v1+v2+v3).

### ساخت (Build)
نیازمندی‌ها: Node 18+، JDK 17+ و بسته‌های `aapt apksigner zipalign dalvik-exchange android-sdk-platform-23` (دبیان/اوبونتو). دستورها در بخش انگلیسی بالا هستند.
اسکریپت ساخت اگر امضا با کلید دیباگ باشد یا امضای v2 نباشد، شکست می‌خورد. کلید خصوصی را هرگز در گیت قرار ندهید.

### معماری
یک پوستهٔ **WebView** تک‌Activity (جاوا، بدون کتابخانهٔ شخص ثالث) برنامهٔ وب را از `assets/www` روی آدرس مجازی HTTPS سرو می‌کند و هر درخواست شبکهٔ دیگری را مسدود می‌کند.
برنامهٔ وب با HTML/CSS/JS ساده نوشته شده (پردازش تصویر با canvas، نویسندهٔ PDF اختصاصی، ذخیره در IndexedDB). پل بومی: انتخاب فایل، مجوز دوربین، ذخیره (SAF) و اشتراک‌گذاری (Sharesheet).

### حریم خصوصی
بدون دسترسی به شبکه و بدون ردیاب؛ داده‌ها روی دستگاه می‌مانند. [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md)

### تست
تست‌های خودکار سرتاسری در Chromium بدون رابط و با شبیه‌سازی گوشی اجرا شده‌اند. روی **گوشی واقعی اندروید اجرا نشده‌اند**؛ [docs/TEST_REPORT.md](docs/TEST_REPORT.md)

### مجوز و مشارکت
مجوز MIT — فایل [LICENSE](LICENSE). APK هیچ کتابخانهٔ شخص ثالثی را در خود ندارد. گزارش مشکل و Pull Request خوش‌آمد است.

### سازندگان
**Hamid Yarali & Hamed Yarali — حمید یارعلی و حامد یارعلی**

</div>
