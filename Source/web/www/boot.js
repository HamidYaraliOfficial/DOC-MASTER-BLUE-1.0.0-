(function(){
var P=Array.prototype,O=Object,S=String;
if(!P.flat)P.flat=function(d){d=d===undefined?1:d;var r=[];(function f(a,k){for(var i=0;i<a.length;i++){if(Array.isArray(a[i])&&k>0)f(a[i],k-1);else r.push(a[i])}})(this,d);return r};
if(!P.at)P.at=function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]};
if(!O.fromEntries)O.fromEntries=function(e){var o={};for(var i=0;i<e.length;i++)o[e[i][0]]=e[i][1];return o};
if(!S.prototype.replaceAll)S.prototype.replaceAll=function(a,b){return this.split(a).join(b)};
if(typeof globalThis==='undefined')window.globalThis=window;
if(!Promise.allSettled)Promise.allSettled=function(a){return Promise.all(a.map(function(p){return Promise.resolve(p).then(function(v){return{status:'fulfilled',value:v}},function(r){return{status:'rejected',reason:r}})}))};
function show(m){var e=document.getElementById('booterr');if(e)e.textContent=(e.textContent+'\n'+m).slice(-1500)}
function info(){var m=/Chrome\/([\d.]+)/.exec(navigator.userAgent);return 'WebView/Chrome '+(m?m[1]:'?')+' | '+innerWidth+'x'+innerHeight+' | stage '+(window.__stage||'boot')}
window.__stage='boot.js';
window.addEventListener('error',function(e){show('ERR: '+e.message+' @'+(e.filename||'')+':'+e.lineno);show(info())});
window.addEventListener('unhandledrejection',function(e){show('REJECT: '+(e.reason&&e.reason.message||e.reason))});
setTimeout(function(){if(!window.__ready){show('Still loading after 12s');show(info())}},12000);
})();
