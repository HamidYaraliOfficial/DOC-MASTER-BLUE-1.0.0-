# Features & honest scope / امکانات و دامنهٔ واقعی (v1.0.0)

## Implemented and tested in a browser engine / پیاده‌سازی و تست‌شده
| Feature | امکان |
|---|---|
| Live camera scanner, multi-page | اسکنر زندهٔ دوربین، چندصفحه‌ای |
| Import images from gallery (multi-select) | وارد کردن تصویر از گالری (چندتایی) |
| Approximate edge detection (bright-paper bounding box) | تشخیص تقریبی لبه (کادر محدوده کاغذ روشن) |
| Manual 4-corner crop (bilinear perspective mapping) | برش دستی چهار گوشه (نگاشت پرسپکتیو تقریبی) |
| Filters: Original, Auto levels, Adaptive B&W, Gray; rotate | فیلترها: اصلی، خودکار، سیاه‌وسفید تطبیقی، خاکستری؛ چرخش |
| Reorder / delete pages | جابه‌جایی و حذف صفحه |
| Drawn image signature, drag & resize, burned into the page | امضای تصویری، جابه‌جایی و تغییر اندازه |
| PDF export: A4 / Letter / fit, 3 quality levels, own PDF writer | خروجی PDF: A4 / Letter / هم‌اندازه، سه سطح کیفیت |
| Save (Android file picker) and Share (Sharesheet) | ذخیره و اشتراک‌گذاری استاندارد اندروید |
| Local library (IndexedDB), draft recovery after restart | کتابخانهٔ محلی و بازیابی پیش‌نویس |
| Persian (RTL) + English (LTR), light / dark / system | فارسی (RTL) و انگلیسی (LTR)، تم روشن/تیره/سیستم |
| Fully offline; only CAMERA permission; no ads | کاملاً آفلاین؛ فقط مجوز دوربین؛ بدون تبلیغ |

## NOT in v1.0.0 (roadmap) / در نسخهٔ ۱٫۰٫۰ نیست
OCR (Persian/English/Arabic) and searchable PDF · opening/merging/splitting/editing existing PDFs · PDF password protection ·
redaction · annotation tools · document type detection, field extraction, summaries, Q&A · encrypted vault, app lock, biometrics ·
backup/restore · print studio · DOCX/other conversions · true homography/OpenCV edge detection · PRO tier, ads, in-app purchase.
Reason: these need heavy libraries (Tesseract models, a PDF engine, crypto) that must be evaluated and tested for licence, size and Persian
quality first. They were deliberately left out instead of shipping buttons that do nothing.
