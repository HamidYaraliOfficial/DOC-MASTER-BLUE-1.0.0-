import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';
import http from 'http';import fs from 'fs';import path from 'path';
const WWW='/home/claude/P/web/www',MT={'.html':'text/html','.js':'application/javascript','.css':'text/css'};let broken=false,legacy=false;
const srv=http.createServer((q,s)=>{let f=path.join(WWW,q.url==='/'?'index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){s.statusCode=404;return s.end()}let d=fs.readFileSync(f);if(broken&&f.endsWith('app.js'))d='var x = ;';s.setHeader('content-type',MT[path.extname(f)]||'x');s.end(d)}).listen(8124);
const R=[];const ok=(n,c,x='')=>{R.push({test:n,result:c?'PASS':'FAIL',detail:x});console.log(c?'PASS':'FAIL',n,x)};
const UA='Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
const b=await puppeteer.launch({args:[...chromium.args,'--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'],executablePath:await chromium.executablePath(),headless:'shell'});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function mk(w=393,h=851){const pg=await b.newPage();pg.errs=[];pg.ext=[];pg.on('pageerror',e=>pg.errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')pg.errs.push(m.text())});
pg.on('request',r=>{const u=r.url();if(!/^(http:\/\/localhost:8124|data:|blob:)/.test(u))pg.ext.push(u)});await pg.setUserAgent(UA);await pg.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});await pg.evaluateOnNewDocument(()=>{window.confirm=()=>true});
const c=await pg.createCDPSession();await c.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:'/home/claude/t/dl'});return pg}
const ev=(pg,s)=>pg.evaluate(s=>document.querySelector(s).click(),s);
async function flow(lang){const pg=await mk();const L=lang,S=n=>pg.screenshot({path:`/home/claude/P/screenshots/raw/${L}-${n}.png`});
await pg.goto('http://localhost:8124/');await pg.waitForFunction('window.__ready===true',{timeout:8000}).catch(()=>{});ok(`[${L}] boots`,await pg.evaluate('window.__ready===true'));
await ev(pg,'[data-a=set]');await ev(pg,`[data-a=lang][data-v=${L}]`);ok(`[${L}] direction`,await pg.evaluate(()=>document.documentElement.dir)===(L==='fa'?'rtl':'ltr'));await S('settings');await ev(pg,'[data-a=home]');await S('home');
const [fc]=await Promise.all([pg.waitForFileChooser(),pg.click('[data-a=imp]')]);await fc.accept([`/home/claude/t/sample-${L==='fa'?'en':'fa'}.jpg`,`/home/claude/t/sample-${L}.jpg`]);
await pg.waitForSelector('#pv',{timeout:15000}).catch(()=>{});await wait(2500);ok(`[${L}] import 2 images -> review`,await pg.evaluate(()=>document.querySelectorAll('.th').length===2&&!!document.getElementById('pv')));
ok(`[${L}] thumbnails valid`,await pg.evaluate(()=>[...document.querySelectorAll('.th')].every(i=>i.naturalWidth>1)));await S('review');
await ev(pg,'[data-a=flt][data-v=bw]');await wait(1800);await S('review-bw');await ev(pg,'[data-a=flt][data-v=enh]');await wait(1500);
await ev(pg,'[data-a=crop]');await pg.waitForSelector('#ci');await wait(500);await S('crop');await ev(pg,'[data-a=cauto]');await wait(500);await ev(pg,'[data-a=cok]');await wait(1800);
await ev(pg,'[data-a=sign]');await wait(300);const c=await pg.$('#sp'),bb=await c.boundingBox();await pg.mouse.move(bb.x+25,bb.y+110);await pg.mouse.down();for(let i=0;i<40;i++)await pg.mouse.move(bb.x+25+i*6.5,bb.y+80+Math.sin(i/2.4)*45-i*.8);await pg.mouse.up();await S('sign');
await ev(pg,'[data-a=sigplace]');await wait(500);await S('sign-place');ok(`[${L}] signature overlay`,await pg.evaluate(()=>!!document.getElementById('sg')));await ev(pg,'[data-a=sigok]');await wait(1800);
await wait(300);
await ev(pg,'[data-a=export]');await wait(300);await pg.evaluate(n=>{document.getElementById('fn').value=n},L==='fa'?'فاکتور-فروش':'sales-invoice');await ev(pg,'[data-a=q][data-v="1"]');await wait(200);await S('export');
fs.readdirSync('/home/claude/t/dl').forEach(f=>fs.unlinkSync('/home/claude/t/dl/'+f));await ev(pg,'[data-a=dosave]');await wait(5000);
const f=fs.readdirSync('/home/claude/t/dl')[0];ok(`[${L}] PDF exported`,!!f);if(f){fs.copyFileSync('/home/claude/t/dl/'+f,`/home/claude/t/out/${L}.pdf`)}
await ev(pg,'[data-a=home]');await wait(600);await S('home-docs');await ev(pg,'[data-a=lib]');await wait(300);await S('library');
ok(`[${L}] doc in library`,await pg.evaluate(()=>document.querySelectorAll('.row').length>=1));
await pg.reload();await pg.waitForFunction('window.__ready===true').catch(()=>{});ok(`[${L}] draft recovery after restart`,await pg.evaluate(()=>!!document.querySelector('[data-a=resume]')));
await ev(pg,'[data-a=resume]');await wait(2500);ok(`[${L}] draft restored (2 pages)`,await pg.evaluate(()=>document.querySelectorAll('.th').length===2));
await ev(pg,'[data-a=home]');await ev(pg,'[data-a=set]');await ev(pg,'[data-a=theme][data-v=dark]');await ev(pg,'[data-a=home]');await S('home-dark');await ev(pg,'[data-a=set]');await ev(pg,'[data-a=theme][data-v=light]');
const bk=await pg.evaluate(()=>window.__ic.back());ok(`[${L}] back from settings -> menu`,bk==='menu');ok(`[${L}] back on home -> exit`,await pg.evaluate(()=>window.__ic.back())==='exit');
ok(`[${L}] no external requests`,pg.ext.length===0,pg.ext.join(' '));ok(`[${L}] no JS errors`,pg.errs.length===0,pg.errs.join('|'));await pg.close()}
await flow('fa');await flow('en');
// layout parity at other sizes
for(const [w,h] of [[360,640],[851,393],[640,360]]){const pg=await mk(w,h);await pg.goto('http://localhost:8124/');await pg.waitForFunction('window.__ready===true').catch(()=>{});const o=await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);ok(`no horizontal overflow ${w}x${h}`,o);await pg.close()}
// legacy engine
{const pg=await mk();await pg.evaluateOnNewDocument(()=>{delete window.WeakRef;delete window.FinalizationRegistry;Element.prototype.replaceChildren=undefined;Array.prototype.flat=undefined;Array.prototype.flatMap=undefined;Array.prototype.at=undefined;Object.fromEntries=undefined;String.prototype.replaceAll=undefined;Promise.allSettled=undefined});await pg.goto('http://localhost:8124/');await pg.waitForFunction('window.__ready===true',{timeout:8000}).catch(()=>{});ok('legacy engine (new APIs removed) boots',await pg.evaluate('window.__ready===true'));await pg.close()}
// error page
{broken=true;const pg=await mk();await pg.goto('http://localhost:8124/');await wait(800);const t=await pg.evaluate(()=>document.getElementById('booterr').textContent);ok('broken app.js -> diagnostic text on screen',/ERR|SyntaxError|Unexpected/i.test(t)&&/Chrome/.test(t),t.replace(/\n/g,' ').slice(0,120));broken=false;await pg.close()}
fs.writeFileSync('/home/claude/t/out/report.json',JSON.stringify(R,null,1));await b.close();srv.close();
console.log(R.filter(r=>r.result==='FAIL').length+' failures / '+R.length);
