// Arma ../index.html desde garganta-phonk.html para que ande en iPhone con iOS viejo.
// Uso: cd fuente && npm install && node construir.js
const fs=require('fs'),path=require('path'),es=require('esbuild');
let h=fs.readFileSync(path.join(__dirname,'garganta-phonk.html'),'utf8');
const must=(a,b,n=1)=>{if(h.split(a).length!==n+1)throw Error('esperaba '+n+': '+a.slice(0,60));h=h.split(a).join(b)};
// audio: constructores y promesas que faltan en Safari viejo
must('const b=new AudioBuffer({length:Math.max(1,x.length),sampleRate:sr,numberOfChannels:1});b.copyToChannel(x,0);return b','const b=bufCtx().createBuffer(1,Math.max(1,x.length),sr);b.getChannelData(0).set(x);return b');
must('const mkbuf=','const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;let bc=null;const bufCtx=()=>bc=bc||new OAC(1,1,44100);\nconst mkbuf=');
must('c=new OfflineAudioContext(2,','c=new OAC(2,',2);
must('await c.startRendering()','await new Promise((r,j)=>{c.oncomplete=e=>r(e.renderedBuffer);const q=c.startRendering();if(q&&q.catch)q.catch(j)})',2);
must('await AC().decodeAudioData(await f.arrayBuffer())','await new Promise((r,j)=>{const fr=new FileReader();fr.onerror=j;fr.onload=()=>{const q=AC().decodeAudioData(fr.result,r,j);if(q&&q.catch)q.catch(j)};fr.readAsArrayBuffer(f)})',2);
must('structuredClone(b)','JSON.parse(JSON.stringify(b))');
// MP3 incluido, sin depender de otro sitio
const lame=fs.readFileSync(path.join(__dirname,'node_modules/lamejs/lame.min.js'),'utf8');
if(/<\/script/i.test(lame))throw Error('lame');
const poly=`(function(){function add(n,f){[Element,Document,DocumentFragment].forEach(function(C){if(!C.prototype[n])C.prototype[n]=f})}
add('replaceChildren',function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments)});
var g=document.createElement('div'),i=0;g.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';g.appendChild(document.createElement('div'));g.appendChild(document.createElement('div'));document.body.appendChild(g);if(g.scrollHeight!==1)document.documentElement.className+=' nogap';document.body.removeChild(g);
if(!Array.prototype.flatMap)Array.prototype.flatMap=function(f,t){return Array.prototype.concat.apply([],this.map(f,t))};
if(!Array.prototype.flat)Array.prototype.flat=function(d){d=d===undefined?1:d;return this.reduce(function(a,v){return a.concat(Array.isArray(v)&&d>0?v.flat(d-1):[v])},[])};})();`;
let n=0;h=h.replace(/<script>([\s\S]*?)<\/script>/g,(m,js)=>{n++;return '<script>'+es.transformSync(js,{target:['safari12','ios12'],supported:{destructuring:true},charset:'utf8'}).code.replace(/<\/script/gi,'<\\/script')+'</script>'});
if(n!==2)throw Error('scripts '+n);
h=h.replace('<script>',()=>'<script>'+poly+'</script>\n<script>'+lame+'</script>\n<script>');
h=h.replace(/let lame ?= ?null;/,()=>'let lame = window.lamejs ? Promise.resolve(window.lamejs) : null;');
if(!h.includes('Promise.resolve(window.lamejs)'))throw Error('lame hook');
// CSS: alternativas antes de clamp()/min() y del recorte
h=h.replace('</style>',()=>'.nogap .row>*,.nogap .acts>*{margin:4px}.nogap button>svg{margin-right:8px}.nogap .ic>svg,.nogap .play>svg{margin:0}\n</style>'); // Safari sin gap en flex
h=h.replace('overflow-x:clip}','overflow-x:hidden;overflow-x:clip}');
h=h.replace(/<style>([\s\S]*?)<\/style>/,(m,css)=>'<style>'+css.replace(/([{;])([\w-]+):([^;{}]*(?:clamp|min|max)\([^;{}]*)/g,(q,a,p,v)=>{
  if(/minmax\(/.test(v)&&!/min\(100%/.test(v))return q;
  const fb={'font-size':/^clamp\(16/.test(v)?'17px':/^clamp\(26/.test(v)?'28px':'34px',padding:/^clamp\(20/.test(v)?'20px 16px 0':/^clamp\(32/.test(v)?'36px 16px':/28px$/.test(v)?'18px 16px 28px':/^24px/.test(v)?'24px 16px 40px':'0 16px',width:'calc(100% + 32px)',margin:'0 -16px',height:'170px','grid-template-columns':'1fr'}[p];
  return fb?`${a}${p}:${fb};${p}:${v}`:q})+'</style>');
fs.writeFileSync(path.join(__dirname,'../index.html'),h);
const out=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(2).join('\n');
console.log('bytes',h.length,'restos modernos:',['?.','??'].map(k=>k+' '+out.split(k).length).join(', '),'(1 = ninguno)');
