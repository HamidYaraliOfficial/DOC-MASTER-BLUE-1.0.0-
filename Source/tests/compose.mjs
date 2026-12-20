import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';import fs from 'fs';
const R='/home/claude/P/screenshots',logo='data:image/png;base64,'+fs.readFileSync('/home/claude/P/assets/logo-512.png').toString('base64');
const sc=[['home','سریع اسناد را اسکن کنید','Scan documents in seconds','دوربین یا گالری، همه‌چیز در چند لمس','Camera or gallery, a few taps'],
['review','تصویر اسناد را خودکار بهتر کنید','Clean up every page automatically','لبه‌ها و روشنایی صفحه اصلاح می‌شود','Edges and brightness are tuned for you'],
['review-bw','فیلتر سیاه‌وسفید برای متن‌های چاپی','Crisp black & white for printed text','سند خوانا، مناسب چاپ و ارسال','Readable pages, ready to print or send'],
['crop','برش و تنظیم دقیق لبه‌ها','Crop and fine-tune the edges','چهار گوشه را با انگشت جابه‌جا کنید','Drag the four corners with your finger'],
['sign-place','سند را امضا کنید','Sign your documents','امضا را بکشید، جابه‌جا و هم‌اندازه کنید','Draw, move and resize your signature'],
['export','چند تصویر را یک PDF کنید','Turn many pages into one PDF','انتخاب کیفیت، اندازهٔ صفحه و حجم فایل','Pick quality, page size and file size'],
['library','اسناد شما همیشه در دسترس','Your documents, always at hand','ذخیره روی خود دستگاه؛ بدون اینترنت','Stored on your device, fully offline'],
['home-dark','رابط آبی، روشن و تیره','Blue interface, light and dark','هماهنگ با تم گوشی شما','Follows your phone theme']];
const b=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:'shell'});const pg=await b.newPage();await pg.setViewport({width:1600,height:900});
let n=0;for(const [k,fa,en,fa2,en2] of sc){n++;for(const L of ['fa','en']){const img='data:image/png;base64,'+fs.readFileSync(`${R}/raw/${L}-${k}.png`).toString('base64'),T=L==='fa'?fa:en,S=L==='fa'?fa2:en2,rtl=L==='fa';
await pg.setContent(`<style>*{box-sizing:border-box}body{margin:0;width:1600px;height:900px;overflow:hidden;background:linear-gradient(135deg,#092B55,#1565D8 70%,#2979FF);font-family:'Noto Sans Arabic','Noto Sans',sans-serif;color:#fff;display:flex;align-items:center;justify-content:center;gap:110px;flex-direction:${rtl?'row':'row-reverse'}}
.ph{height:800px;aspect-ratio:393/851;border:14px solid #0b1220;border-radius:56px;overflow:hidden;box-shadow:0 40px 80px #0008,0 0 0 3px #3b4a66;background:#000}.ph img{width:100%;height:100%;display:block}
.tx{width:640px;text-align:${rtl?'right':'left'};direction:${rtl?'rtl':'ltr'}}.tx h1{font-size:64px;line-height:1.3;margin:24px 0 16px}.tx p{font-size:30px;opacity:.88;margin:0}.lg{display:flex;align-items:center;gap:16px;font-weight:700;font-size:26px;letter-spacing:1px;flex-direction:${rtl?'row-reverse':'row'};justify-content:${rtl?'flex-start':'flex-start'}}.lg img{width:72px;height:72px}</style>
<div class=ph><img src="${img}"></div><div class=tx><div class=lg><img src="${logo}"><span>DOC MASTER BLUE</span></div><h1>${T}</h1><p>${S}</p></div>`);await new Promise(r=>setTimeout(r,250));await pg.screenshot({path:`${R}/store-${L}-${String(n).padStart(2,'0')}.png`})}}
await b.close();
