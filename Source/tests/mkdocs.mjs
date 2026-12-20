import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:'shell'});
const pg=await b.newPage();await pg.setViewport({width:1200,height:1600});
const css=`body{margin:0;width:1200px;height:1600px;background:radial-gradient(circle at 30% 20%,#7a5a3a,#3b2a1b);display:flex;align-items:center;justify-content:center;font-family:'Noto Sans Arabic','Noto Sans',sans-serif}
.p{width:900px;height:1250px;background:#fbfaf6;box-shadow:0 30px 60px #000a;padding:70px;box-sizing:border-box;color:#222;transform:rotate(-1.2deg)}
h1{margin:0 0 6px;font-size:44px;color:#0a3a7a}.m{color:#666;font-size:22px;display:flex;justify-content:space-between}
table{width:100%;border-collapse:collapse;margin-top:40px;font-size:26px}th{background:#e6eefb;padding:14px}td{padding:14px;border-bottom:1px solid #ccc}
.t{margin-top:40px;font-size:34px;font-weight:700;display:flex;justify-content:space-between}.s{margin-top:60px;font-size:22px;color:#555;line-height:1.9}`;
const fa=`<div class=p dir=rtl><h1>فاکتور فروش</h1><div class=m><span>شمارهٔ فاکتور: ۱۴۰۵/۰۳۸۲</span><span>تاریخ: ۱۴۰۵/۰۹/۲۲</span></div>
<table><tr><th>شرح</th><th>تعداد</th><th>مبلغ (ریال)</th></tr><tr><td>اسکنر رومیزی</td><td>۱</td><td>۱۸٬۵۰۰٬۰۰۰</td></tr><tr><td>کاغذ A4 (بسته)</td><td>۴</td><td>۹٬۲۰۰٬۰۰۰</td></tr><tr><td>پوشهٔ بایگانی</td><td>۱۰</td><td>۳٬۵۰۰٬۰۰۰</td></tr><tr><td>خدمات نصب</td><td>۱</td><td>۱٬۸۰۰٬۰۰۰</td></tr></table>
<div class=t><span>جمع کل</span><span>۳۳٬۰۰۰٬۰۰۰</span></div><div class=s>فروشنده: شرکت نمونهٔ آبی<br>توضیحات: این سند فقط برای نمایش برنامه ساخته شده است.</div></div>`;
const en=`<div class=p><h1>Sales Invoice</h1><div class=m><span>Invoice No: 2026/0382</span><span>Date: 2026-12-13</span></div>
<table><tr><th align=left>Description</th><th>Qty</th><th align=right>Amount</th></tr><tr><td>Desktop scanner</td><td align=center>1</td><td align=right>$ 185.00</td></tr><tr><td>A4 paper (ream)</td><td align=center>4</td><td align=right>$ 92.00</td></tr><tr><td>Archive folders</td><td align=center>10</td><td align=right>$ 35.00</td></tr><tr><td>Installation</td><td align=center>1</td><td align=right>$ 18.00</td></tr></table>
<div class=t><span>Total</span><span>$ 330.00</span></div><div class=s>Seller: Sample Blue Co.<br>Note: sample document created only to demonstrate the app.</div></div>`;
for(const [n,h] of [['fa',fa],['en',en]]){await pg.setContent(`<style>${css}</style>${h}`);await new Promise(r=>setTimeout(r,300));await pg.screenshot({path:`/home/claude/t/sample-${n}.jpg`,type:'jpeg',quality:88})}
await b.close();
