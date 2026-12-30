/* Solo Lingo (eski adı Almanca Hattı) — standalone app (web + Android via Capacitor) */
(function(){
'use strict';
/* ---------- curriculum ---------- */
// Sections follow the Duolingo German course layout (sections and unit pacing); all sentences are our own.
/* Courses: German follows Duolingo's German course layout, Russian Duolingo's Russian-for-Turkish layout,
   English Duolingo's English-for-Turkish layout (unit titles and pacing only; all sentences are our own). */
const COURSE=window.COURSE||'de';
const LANGS={
de:{name:'Almanca',dat:'Almancaya',poss:'Almancası',flag:'🇩🇪',bcp:'de-DE',tl:'de',hello:'Hallo',sample:'Guten Tag! Wie geht es Ihnen heute?',levels:[
{k:'S1',n:'1',cefr:'A1',t:'Giriş',d:'İlk adımlar: kafe, tanışma, aile, yol sorma',c:'#ffc93c',total:10},
{k:'S2',n:'2',cefr:'A1',t:'A1 · 1. kısım',d:'Günlük hayat, ev, sağlık, şehir, iş',c:'#ffb347',total:30},
{k:'S3',n:'3',cefr:'A1',t:'A1 · 2. kısım',d:'Rutin, alışveriş, okul, kutlamalar, geçmiş',c:'#ffa26b',total:30},
{k:'S4',n:'4',cefr:'A2',t:'A2',d:'Duygular, seyahat, banka, sağlık, kültür',c:'#ff8c7a',total:60},
{k:'S5',n:'5',cefr:'B1',t:'B1 · 1. kısım',d:'Bağımsız konuşma, iş ve toplum',c:'#7fd69a',total:250},
{k:'S6',n:'6',cefr:'B1',t:'B1 · 2. kısım',d:'Fikir, haber, resmi işler',c:'#5ec4a8',total:250},
{k:'S7',n:'7',cefr:'B2',t:'B2 · 1. kısım',d:'Tartışma, uzmanlık konuları',c:'#7cb8ff',total:200},
{k:'S8',n:'8',cefr:'B2',t:'B2 · 2. kısım',d:'Akıcı ve nüanslı Almanca',c:'#9aa6ff',total:200}]},
en:{name:'İngilizce',dat:'İngilizceye',poss:'İngilizcesi',flag:'🇬🇧',bcp:'en-US',tl:'en',hello:'Hello',sample:'Hello! How are you doing today?',levels:[
{k:'S1',n:'1',cefr:'A1',t:'Giriş',d:'İlk kelimeler, selamlaşma, kendini tanıtma',c:'#ffc93c',total:10},
{k:'S2',n:'2',cefr:'A1',t:'A1 · 1. kısım',d:'Günlük hayat, aile, yemek, şehir',c:'#ffb347',total:30},
{k:'S3',n:'3',cefr:'A1',t:'A1 · 2. kısım',d:'Rutin, alışveriş, seyahat, geçmiş zaman',c:'#ffa26b',total:30},
{k:'S4',n:'4',cefr:'A2',t:'A2',d:'Present perfect, koşul cümleleri, iş ve sağlık',c:'#ff8c7a',total:60},
{k:'S5',n:'5',cefr:'B1',t:'B1 · 1. kısım',d:'Seyahat, iş, ilişkiler, günlük konuşmalar',c:'#7fd69a',total:255},
{k:'S6',n:'6',cefr:'B1',t:'B1 · 2. kısım',d:'Görüş bildirme, haberler, dilekler, koşul cümleleri',c:'#5ec4a8',total:260},
{k:'S7',n:'7',cefr:'B2',t:'B2 · 1. kısım',d:'İkna, pazarlık, deyimler, karmaşık duygular',c:'#7cb8ff',total:180},
{k:'S8',n:'8',cefr:'B2',t:'B2 · 2. kısım',d:'Akıcı ve nüanslı İngilizce',c:'#9aa6ff',total:180}]},
ru:{name:'Rusça',dat:'Rusçaya',poss:'Rusçası',flag:'🇷🇺',bcp:'ru-RU',tl:'ru',hello:'Привет',sample:'Здравствуйте! Как у вас дела сегодня?',levels:[
{k:'S1',n:'1',cefr:'A1',t:'Giriş',d:'Kiril alfabesi, ilk kelimeler, basit cümleler',c:'#ffc93c',total:9},
{k:'S2',n:'2',cefr:'A1',t:'A1 · 1. kısım',d:'Haller, şimdiki ve geçmiş zaman, aile, ev, meslekler',c:'#ffb347',total:30},
{k:'S3',n:'3',cefr:'A1',t:'A1 · 2. kısım',d:'Tarih, emir kipi, şehir, ulaşım, sağlık, hareket fiilleri',c:'#ffa26b',total:30},
{k:'S4',n:'4',cefr:'A2',t:'A2',d:'Fiil görünüşü, karşılaştırma, который, бы, yolculuk ve iş',c:'#ff8c7a',total:50},
{k:'S5',n:'5',cefr:'B1',t:'B1 · 1. kısım',d:'Ortaçlar, ulaçlar, görüş bildirme, haberler, resmî yazışma',c:'#7fd69a',total:50},
{k:'S6',n:'6',cefr:'B1',t:'B1 · 2. kısım',d:'Belirsizlik ekleri, deyimler, atasözleri, ekonomi, kültür',c:'#5ec4a8',total:50},
{k:'S7',n:'7',cefr:'B2',t:'B2 · 1. kısım',d:'İkna, tartışma, deyimler, akademik ve resmî dil',c:'#7cb8ff',total:40},
{k:'S8',n:'8',cefr:'B2',t:'B2 · 2. kısım',d:'Akıcı ve nüanslı Rusça: üslup, mizah, kültür',c:'#9aa6ff',total:40}]}};
const LG=LANGS[COURSE]||LANGS.de;
const TYPE_TIP={de:'ä, ö, ü, ß yerine ae, oe, ue, ss yazabilirsin.',ru:'Rusça klavyen yoksa Latin harfleriyle yazabilirsin: privet = привет.',en:'Kısaltmalar da olur: I am = I\'m.'}[COURSE]||'';
const LEVELS=LG.levels;
const LC=Object.fromEntries(LEVELS.map(l=>[l.k,l.c]));
const LBL=Object.fromEntries(LEVELS.map(l=>[l.k,l.n+'. bölüm']));
const CEFR=Object.fromEntries(LEVELS.map(l=>[l.k,l.cefr]));
const LESSONS=6;
const LN=['Yeni ifadeler','Kalıplar','Cümleler','Pekiştir','Dinle ve konuş','Karışık tekrar'];
const BASE=LEVELS.flatMap(l=>(window.CUR[l.k]||[]).map((u,i)=>Object.assign({id:l.k+'-'+i,lv:l.k},u)));
const CFG=window.APP_CONFIG||{};
const MODEL='claude-haiku-5-5';

/* ---------- helpers ---------- */
const I={
flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.4-5 .2 1.7 1 2.8 2 3.2C11 8.5 11 5 12 2z"/></svg>',
snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
bolt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
spk:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
slow:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 16c0-4 3.5-7 8-7s8 3 8 7H3zm16-2.5c1.5 0 2.5-1 2.5-2.2S20.6 9 19.5 9.6"/><circle cx="21" cy="10" r="1.2"/></svg>',
mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>',
map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 3v18M6 8h8a4 4 0 0 1 4 4v9"/><circle cx="6" cy="8" r="2.2" fill="currentColor"/><circle cx="18" cy="16" r="2.2" fill="currentColor"/></svg>',
gym:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>',
chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>',
me:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9.5a2 2 0 0 1 4 0"/></svg>',
redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',
clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
open:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 5h7l2 2h9v12H3z"/></svg>',
inf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 8.5c-2 0-3.5 1.6-3.5 3.5s1.5 3.5 3.5 3.5c3.5 0 6.5-7 10-7 2 0 3.5 1.6 3.5 3.5S19 15.5 17 15.5c-3.5 0-6.5-7-10-7z"/></svg>'};
/* Brezi wears a different hat in each course */
const HAT={de:'<g><ellipse cx="50" cy="21" rx="21" ry="4.5" fill="#3d7536"/><path d="M36 21Q37 6 50 5Q63 6 64 21z" fill="#4f9a48" stroke="#2f5e2a" stroke-width="2"/><rect x="37" y="15" width="26" height="4" fill="#7a4b2a"/><path d="M61 16Q72 4 70 0Q66 8 59 14z" fill="#f2f2f2" stroke="#9aa" stroke-width="1"/></g>',
en:'<g><ellipse cx="50" cy="21" rx="20" ry="4" fill="#262433"/><path d="M37 21Q37 5 50 5Q63 5 63 21z" fill="#34324a" stroke="#1d1b29" stroke-width="2"/><rect x="37.5" y="15" width="25" height="4" fill="#d4343f"/><circle cx="44" cy="11" r="2" fill="#fff" opacity=".25"/></g>',
ru:'<g><path d="M33 22Q33 4 50 4Q67 4 67 22z" fill="#7a5236" stroke="#5a3a24" stroke-width="2"/><rect x="31" y="15" width="38" height="9" rx="4.5" fill="#efe3d2" stroke="#cdbba3" stroke-width="1.5"/><path d="M33 22q-5 6-3 14l6-2q-1-6 2-11z" fill="#efe3d2" stroke="#cdbba3" stroke-width="1.2"/><path d="M67 22q5 6 3 14l-6-2q1-6-2-11z" fill="#efe3d2" stroke="#cdbba3" stroke-width="1.2"/><path d="M50 7.5l1.3 2.7 3 .4-2.2 2 .5 3-2.6-1.4-2.6 1.4.5-3-2.2-2 3-.4z" fill="#e5484d"/></g>'}[COURSE]||'';
function brezi(m){m=m||'happy';const mouth=m==='sad'?'M44 71 Q50 66 56 71':'M43 67 Q50 75 57 67';
return '<svg class="buddy" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="93" rx="28" ry="4" fill="currentColor" opacity=".08"/><path d="M50 30C30 6 2 20 7 48c4 26 32 38 43 22 11 16 39 4 43-22C98 20 70 6 50 30z" fill="var(--pretzel)" stroke="var(--pretzelEdge)" stroke-width="3"/><ellipse cx="32" cy="42" rx="10" ry="11" fill="var(--bg)" stroke="var(--pretzelEdge)" stroke-width="3"/><ellipse cx="68" cy="42" rx="10" ry="11" fill="var(--bg)" stroke="var(--pretzelEdge)" stroke-width="3"/><g fill="#fff8ea"><rect x="16" y="22" width="5" height="3" rx="1.5" transform="rotate(-30 18 23)"/><rect x="78" y="25" width="5" height="3" rx="1.5" transform="rotate(25 80 26)"/><rect x="12" y="58" width="5" height="3" rx="1.5"/><rect x="84" y="56" width="5" height="3" rx="1.5" transform="rotate(-20 86 57)"/><rect x="47" y="20" width="5" height="3" rx="1.5"/></g>'+(m==='sad'?'<path d="M40 58l6 2M60 58l-6 2" stroke="#2b2440" stroke-width="2.4" stroke-linecap="round"/>':'')+'<circle cx="43" cy="62" r="3.4" fill="#2b2440"/><circle cx="57" cy="62" r="3.4" fill="#2b2440"/><circle cx="44.2" cy="60.8" r="1.1" fill="#fff"/><circle cx="58.2" cy="60.8" r="1.1" fill="#fff"/><ellipse cx="36" cy="68" rx="4" ry="2.4" fill="#ff8c9a" opacity=".75"/><ellipse cx="64" cy="68" rx="4" ry="2.4" fill="#ff8c9a" opacity=".75"/>'+(m==='wow'?'<ellipse cx="50" cy="70" rx="3" ry="3.6" fill="#2b2440"/>':'<path d="'+mouth+'" fill="none" stroke="#2b2440" stroke-width="2.6" stroke-linecap="round"/>')+HAT+'</svg>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date());
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dstr(d)};
const dayDiff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
const NUM1=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'],NUM10=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
function numDe(n){if(n<20)return NUM1[n];if(n<100){const o=n%10,t=NUM10[Math.floor(n/10)];return o?(o===1?'ein':NUM1[o])+'und'+t:t}
if(n<1000){const h=Math.floor(n/100),r=n%100;return (h===1?'ein':NUM1[h])+'hundert'+(r?numDe(r):'')}
if(n<1e6){const k=Math.floor(n/1000),r=n%1000;return (k===1?'ein':numDe(k))+'tausend'+(r?numDe(r):'')}return String(n)}
const digitsDe=s=>String(s).replace(/(\d+)[.,](\d+)/g,'$1 komma $2').replace(/\d+/g,m=>m.length>6?m:numDe(+m)).replace(/\beins (uhr|euro|jahr|mal)\b/gi,'ein $1');
const EN1=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],EN10=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numEn(n){if(n<20)return EN1[n];if(n<100)return EN10[Math.floor(n/10)]+(n%10?' '+EN1[n%10]:'');if(n<1000)return EN1[Math.floor(n/100)]+' hundred'+(n%100?' '+numEn(n%100):'');if(n<1e6)return numEn(Math.floor(n/1000))+' thousand'+(n%1000?' '+numEn(n%1000):'');return String(n)}
const RU1=['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'],RU10=['','','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'],RU100=['','сто','двести','триста','четыреста','пятьсот','шестьсот','семьсот','восемьсот','девятьсот'];
function numRu(n){if(n<20)return RU1[n];if(n<100)return RU10[Math.floor(n/10)]+(n%10?' '+RU1[n%10]:'');if(n<1000)return RU100[Math.floor(n/100)]+(n%100?' '+numRu(n%100):'');if(n<1e6){const k=Math.floor(n/1000),r=n%1000,k1=k%10,k2=k%100;const w=k===1?'тысяча':(k1>=2&&k1<=4&&!(k2>=12&&k2<=14))?'тысячи':'тысяч';return (k===1?'':numRu(k)+' ')+w+(r?' '+numRu(r):'')}return String(n)}
const digitsEn=s=>String(s).replace(/\d+/g,m=>m.length>6?m:numEn(+m));
const digitsRu=s=>String(s).replace(/\d+/g,m=>m.length>6?m:numRu(+m));
/* Russian: compare in Latin letters so learners without a Cyrillic keyboard can type "privet" for "привет" */
const RUL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const ruLat=s=>s.replace(/[а-яё]/g,c=>RUL[c]).replace(/kh/g,'h').replace(/shch/g,'sch').replace(/iy\b/g,'y').replace(/yy/g,'y').replace(/j/g,'y').replace(/x/g,'h').replace(/yo/g,'e');
const EN_C=[[/\bi'm\b/g,'i am'],[/\b(you|we|they)'re\b/g,'$1 are'],[/\b(he|she|it|that|there|what|who|where)'s\b/g,'$1 is'],[/\b(i|you|we|they)'ve\b/g,'$1 have'],[/\b(i|you|he|she|we|they|it)'ll\b/g,'$1 will'],[/\b(i|you|he|she|we|they)'d\b/g,'$1 would'],[/\bcan't\b/g,'cannot'],[/\bcan not\b/g,'cannot'],[/\bwon't\b/g,'will not'],[/\bshan't\b/g,'shall not'],[/\b(\w+)n't\b/g,'$1 not']];
const enExpand=s=>EN_C.reduce((t,[r,v])=>t.replace(r,v),s.replace(/[’‘]/g,"'"));
const foldCommon=s=>s.replace(/[.,!?¿¡"'’‚‘„“”«»;:()–—-]/g,' ').replace(/ı/g,'i').replace(/i̇/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ç/g,'c').replace(/\s+/g,' ').trim();
const normDe=s=>foldCommon(digitsDe(String(s)).toLowerCase().replace(/ß/g,'ss').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u'));
const normEn=s=>foldCommon(enExpand(digitsEn(String(s)).toLowerCase()).replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u'));
const normRu=s=>foldCommon(ruLat(digitsRu(String(s)).toLowerCase()).replace(/ö/g,'o').replace(/ü/g,'u'));
const norm=COURSE==='ru'?normRu:COURSE==='en'?normEn:normDe;
const lev=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
const words=s=>s.replace(/[.,!?;:„“"]/g,'').split(/\s+/).filter(Boolean);
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- state ---------- */
const KEY='almanca-hatti-v1';
const DEF={v:4,xp:0,days:{},goal:20,streak:0,best:0,lastDay:null,freezes:2,units:{},items:{},mistakes:[],leg:{},rate:1,voice:'auto',coach:{},blitz:0,coachText:false,autoSpeak:true,sfx:true,level:'S1',onboarded:false,custom:[],gen:{},showTr:true,ts:0,
stats:{lessons:0,perfect:0,listen:0,speak:0,correct:0,cards:0},daily:{},badges:{},remind:{on:false,h:20,m:0},board:{on:false,name:''}};
function migrate(s){const raw=s||{};s=Object.assign(clone(DEF),raw);s.stats=Object.assign(clone(DEF.stats),raw.stats||{});s.remind=Object.assign(clone(DEF.remind),raw.remind||{});
if((raw.v||0)<4){s.units={};s.leg={};const old=raw.level||'A1';s.level=['B1','B2','C1','C2'].includes(old)?'S5':'S1';s.custom=[];s.gen={}}
if(s.level==='X')s.level='S5';s.custom=(s.custom||[]).map(u=>u.lv==='X'?Object.assign({},u,{lv:'S5'}):u);s.course=s.course||'de';s.bank=s.bank||{};if(s.course===COURSE&&!LEVELS.some(l=>l.k===s.level))s.level='S1';s.v=4;return s}
/* per-course progress: the active course lives at the top level, the others wait in st.bank */
const CK=['units','items','mistakes','leg','level','custom','gen','coach','blitz','onboarded'];
const freshCourse=()=>({units:{},items:{},mistakes:[],leg:{},level:'S1',custom:[],gen:{},coach:{},blitz:0,onboarded:false});
function packCourse(s){const f=freshCourse(),o={};for(const k of CK)o[k]=clone(s[k]===undefined?f[k]:s[k]);return o}
function useCourse(s,c){s.course=s.course||'de';s.bank=s.bank||{};if(s.course===c)return false;s.bank[s.course]=packCourse(s);Object.assign(s,freshCourse(),clone(s.bank[c]||{}));delete s.bank[c];s.course=c;if(!LEVELS.some(l=>l.k===s.level))s.level='S1';return true}
let st=migrate(JSON.parse(lsGet(KEY,'null')));const swapped=useCourse(st,COURSE);
let note='';
function save(){st.ts=Date.now();lsSet(KEY,JSON.stringify(st));schedulePush()}
function checkStreak(){if(!st.lastDay)return;const gap=dayDiff(st.lastDay,today())-1;if(gap<=0)return;if(st.streak>0&&gap<=st.freezes){st.freezes-=gap;st.lastDay=addDays(today(),-1);note=gap+' gün kaçırdın, seri dondurma serini korudu.'}else{if(st.streak>0)note='Serin sıfırlandı. Bugün yeni bir seri başlatalım!';st.streak=0}save()}
const todayXp=()=>st.days[today()]||0;
const weekStart=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return dstr(d)};
const weekXp=()=>{const w=weekStart();let n=0;for(let k=0;k<7;k++)n+=st.days[addDays(w,k)]||0;return n};

/* ---------- daily quests & badges ---------- */
const QDEF={xp:{t:g=>`${g} XP kazan`,n:()=>st.goal,v:d=>todayXp()},lessons:{t:()=>'3 ders bitir',n:()=>3,v:d=>d.lessons||0},perfect:{t:()=>'Hatasız 1 ders bitir',n:()=>1,v:d=>d.perfect||0},
combo:{t:()=>'Üst üste 10 doğru cevap ver',n:()=>10,v:d=>d.combo||0},listen:{t:()=>'8 dinleme alıştırması yap',n:()=>8,v:d=>d.listen||0},speak:{t:()=>'5 kez sesli cevap ver',n:()=>5,v:d=>d.speak||0},
fix:{t:()=>'Hatalarından 3 tanesini düzelt',n:()=>3,v:d=>d.fix||0},cards:{t:()=>'15 kelime kartı çalış',n:()=>15,v:d=>d.cards||0}};
function day(){if(st.daily.d!==today())st.daily={d:today(),claimed:[]};return st.daily}
function quests(){const d=today(),h=[...d].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7),pool=['lessons','perfect','combo','listen','fix','cards'].concat(SR.ok?['speak']:[]);const out=['xp'];let k=h;while(out.length<3){const q=pool[k%pool.length];if(!out.includes(q))out.push(q);k=Math.floor(k/7)+13}return out}
/* badges: [id, title, description, earned?, icon, progress → [now, target]] */
const coachDone=()=>Object.keys(st.coach||{}).length;
const coursesUsed=()=>{const b=st.bank||{};let n=Object.keys(st.items||{}).length?1:0;for(const k in b)if(b[k]&&Object.keys(b[k].items||{}).length)n++;return n};
const BD=(id,t,d,ic,now,target)=>[id,t,d,()=>now()>=target,ic,()=>[Math.min(now(),target),target]];
const BADGES=[
BD('streak3','Isınma turu','3 günlük seri','🔥',()=>st.best,3),BD('streak7','Bir hafta','7 günlük seri','🔥',()=>st.best,7),BD('streak30','Bir ay','30 günlük seri','🔥',()=>st.best,30),BD('streak100','Yüz gün','100 günlük seri','🔥',()=>st.best,100),BD('streak365','Bir yıl','365 günlük seri','👑',()=>st.best,365),
BD('xp100','İlk adım','100 XP','⭐',()=>st.xp,100),BD('xp1000','Bin XP','1.000 XP','⭐',()=>st.xp,1000),BD('xp5000','XP ustası','5.000 XP','🌟',()=>st.xp,5000),BD('xp20000','XP efsanesi','20.000 XP','💫',()=>st.xp,20000),
BD('words50','Kelime avcısı','50 ifade öğren','📚',()=>learnedCount(),50),BD('words250','Kelime hazinesi','250 ifade öğren','📚',()=>learnedCount(),250),BD('words1000','Kelime kralı','1.000 ifade öğren','📖',()=>learnedCount(),1000),BD('words3000','Ayaklı sözlük','3.000 ifade öğren','🧠',()=>learnedCount(),3000),
BD('unit1','İlk durak','İlk üniteyi bitir','🚩',()=>unitsDone(),1),BD('unit10','Yola çıktın','10 ünite bitir','🚩',()=>unitsDone(),10),BD('unit50','Kıtalar arası','50 ünite bitir','🗺️',()=>unitsDone(),50),BD('unit200','Dünya turu','200 ünite bitir','🌍',()=>unitsDone(),200),
['s1','Giriş tamam','Giriş bölümünü bitir',()=>secDone('S1'),'🎒'],['s3','A1 tamam','A1 bölümlerini bitir',()=>secDone('S2')&&secDone('S3'),'🥉'],['s4','A2 tamam','A2 bölümünü bitir',()=>secDone('S4'),'🥈'],['s6','B1 tamam','B1 bölümlerini bitir',()=>secDone('S5')&&secDone('S6'),'🥇'],['s8','B2 tamam','B2 bölümlerini bitir',()=>secDone('S7')&&secDone('S8'),'🏆'],
BD('perfect10','Kusursuz','10 hatasız ders','💎',()=>st.stats.perfect,10),BD('perfect50','Mükemmeliyetçi','50 hatasız ders','💎',()=>st.stats.perfect,50),BD('legend1','Efsane','1 üniteyi efsane yap','🏅',()=>Object.keys(st.leg).length,1),BD('legend10','Efsaneler ligi','10 üniteyi efsane yap','🏅',()=>Object.keys(st.leg).length,10),
BD('combo20','Seri katil','Üst üste 20 doğru','⚡',()=>st.stats.combo||0,20),BD('combo50','Durdurulamaz','Üst üste 50 doğru','⚡',()=>st.stats.combo||0,50),BD('fix25','Hatadan ders','25 hatanı düzelt','🩹',()=>st.stats.fix||0,25),BD('fix200','Hata avcısı','200 hatanı düzelt','🩹',()=>st.stats.fix||0,200),
BD('speak50','Bülbül','50 sesli cevap','🎤',()=>st.stats.speak,50),BD('speak300','Hatip','300 sesli cevap','🎙️',()=>st.stats.speak,300),BD('listen100','Kulak misafiri','100 dinleme alıştırması','🎧',()=>st.stats.listen,100),BD('cards200','Kart ustası','200 kart çalış','🃏',()=>st.stats.cards,200),
BD('coach3','Sohbet başladı','3 konuşma senaryosu bitir','💬',coachDone,3),BD('coach14','Her yerde konuşurum','14 konuşma senaryosu bitir','🗣️',coachDone,14),BD('blitz20','Hızlı parmaklar','Hızlı turda 20 doğru','⏱️',()=>st.blitz||0,20),BD('blitz40','Şimşek','Hızlı turda 40 doğru','⏱️',()=>st.blitz||0,40),
BD('early','Erkenci kuş','Saat 8’den önce 5 ders','🌅',()=>st.stats.early||0,5),BD('night','Gece kuşu','Saat 22’den sonra 5 ders','🦉',()=>st.stats.night||0,5),BD('weekly','Haftanın yıldızı','Bir haftada 500 XP','📅',()=>weekXp(),500),BD('poly2','Çok dilli','İkinci bir dile başla','🌐',coursesUsed,2),BD('poly3','Poliglot','Üç dilin hepsine başla','🌐',coursesUsed,3)];
const learnedCount=()=>Object.values(st.items).filter(r=>r.seen).length;
const unitsDone=()=>Object.values(st.units).filter(v=>v>=LESSONS).length;
const secDone=k=>{const l=BASE.filter(u=>u.lv===k);return l.length>0&&l.every(u=>uDone(u.id)>=LESSONS)};
function toast(html){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.innerHTML=html;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3200)}
function checkRewards(){const d=day();let bonus=0,msgs=[];for(const q of quests()){const Q=QDEF[q];if(!d.claimed.includes(q)&&Q.v(d)>=Q.n()){d.claimed.push(q);bonus+=10;msgs.push(Q.t(Q.n()))}}
if(bonus){st.xp+=bonus;st.days[today()]=(st.days[today()]||0)+bonus}
for(const [id,t] of BADGES.map(b=>[b[0],b[1]]))if(!st.badges[id]&&BADGES.find(b=>b[0]===id)[3]()){st.badges[id]=today();msgs.push('Rozet: '+t)}
if(msgs.length){toast(`${brezi('wow')}<div><b>${msgs.length>1?'Tebrikler!':'Görev tamam!'}</b><span>${esc(msgs.join(' · '))}${bonus?' · +'+bonus+' XP':''}</span></div>`);setTimeout(()=>sfx('done'),200);save()}}

/* ---------- merge (two devices) ---------- */
function mergeCourse(ca,cb,aNewer){const n=aNewer?ca:cb,o=aNewer?cb:ca,r=Object.assign(freshCourse(),clone(o),clone(n));
r.units=Object.assign({},o.units);for(const [k,v] of Object.entries(n.units||{}))r.units[k]=Math.max(v,r.units[k]||0);
r.leg=Object.assign({},o.leg,n.leg);r.coach=Object.assign({},o.coach,n.coach);r.gen=Object.assign({},o.gen,n.gen);r.blitz=Math.max(ca.blitz||0,cb.blitz||0);
r.items=clone(o.items||{});for(const [k,v] of Object.entries(n.items||{})){const p=r.items[k];if(!p||(v.seen||0)>=(p.seen||0))r.items[k]=v}
r.mistakes=[...new Set([...(n.mistakes||[]),...(o.mistakes||[])])].filter(d=>!(r.items[d]&&r.items[d].s>=2));
const ids=new Set((n.custom||[]).map(c=>c.id));r.custom=[...(n.custom||[]),...(o.custom||[]).filter(c=>!ids.has(c.id))];
r.level=n.level||o.level||'S1';r.onboarded=!!(ca.onboarded||cb.onboarded);return r}
function mergeState(a,b){const aNewer=!((b.ts||0)>(a.ts||0)),n=aNewer?a:b,o=aNewer?b:a,r=clone(n);
r.xp=Math.max(a.xp||0,b.xp||0);
r.days=Object.assign({},o.days);for(const [d,v] of Object.entries(n.days||{}))r.days[d]=Math.max(v,r.days[d]||0);
const la=a.lastDay||'',lb=b.lastDay||'',s=la>lb?a:lb>la?b:((a.streak||0)>=(b.streak||0)?a:b);r.streak=s.streak;r.lastDay=s.lastDay;r.freezes=s.freezes;r.best=Math.max(a.best||0,b.best||0);
r.stats=Object.assign({},o.stats);for(const [k,v] of Object.entries(n.stats||{}))r.stats[k]=Math.max(v||0,r.stats[k]||0);r.badges=Object.assign({},o.badges,n.badges);
if(a.daily&&b.daily&&a.daily.d===b.daily.d){const x=Object.assign({},a.daily);for(const [k,v] of Object.entries(b.daily))x[k]=typeof v==='number'?Math.max(v,x[k]||0):k==='claimed'?[...new Set([...(x.claimed||[]),...v])]:v;r.daily=x}else r.daily=(a.daily&&b.daily?(a.daily.d>b.daily.d?a.daily:b.daily):(a.daily||b.daily||{}));
/* every course on both sides, then unpack the newer side's active course */
const A=Object.assign({},a.bank||{},{[a.course||'de']:packCourse(a)}),B=Object.assign({},b.bank||{},{[b.course||'de']:packCourse(b)});
r.bank={};for(const c of new Set([...Object.keys(A),...Object.keys(B)]))r.bank[c]=A[c]&&B[c]?mergeCourse(A[c],B[c],aNewer):clone(A[c]||B[c]);
r.course=n.course||'de';Object.assign(r,r.bank[r.course]);delete r.bank[r.course];
r.ts=Math.max(a.ts||0,b.ts||0);return r}

/* ---------- cloud sync (Supabase) ---------- */
const SB=(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase)?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
let USER=null,sync={state:SB?'out':'off',at:0,msg:''},pushT=null,pushing=false,pushAgain=false;
function schedulePush(){if(!SB||!USER)return;clearTimeout(pushT);pushT=setTimeout(push,1200)}
async function push(){if(!SB||!USER)return;if(pushing){pushAgain=true;return}pushing=true;
try{const {error}=await SB.from('progress').upsert({user_id:USER.id,data:st,updated_at:new Date().toISOString()});if(error)throw error;sync={state:'ok',at:Date.now(),msg:''};pushBoard()}catch(e){sync={state:'err',at:sync.at,msg:'Kaydedilemedi, internet gelince tekrar denenecek.'}}
pushing=false;if(pushAgain){pushAgain=false;push()}if(view==='me'&&!L)render()}
async function pull(){if(!SB||!USER)return;try{const {data,error}=await SB.from('progress').select('data').eq('user_id',USER.id).maybeSingle();if(error)throw error;
const foreign=st.owner&&st.owner!==USER.id;
if(data&&data.data){const remote=migrate(data.data),merged=foreign?remote:mergeState(st,remote);useCourse(merged,COURSE);merged.owner=USER.id;const changed=JSON.stringify(merged)!==JSON.stringify(remote);st=merged;lsSet(KEY,JSON.stringify(st));if(changed)push();else sync={state:'ok',at:Date.now(),msg:''}}
else{if(foreign){st=migrate(null);useCourse(st,COURSE)}st.owner=USER.id;lsSet(KEY,JSON.stringify(st));push()}
rebuild();checkStreak();if(st.onboarded)$('#modal').hidden=true;if(!L)render()}catch(e){sync={state:'err',at:sync.at,msg:'Sunucuya ulaşılamadı.'};if(!L)render()}}
if(SB){SB.auth.onAuthStateChange((ev,session)=>{const u=session&&session.user||null;const was=USER&&USER.id;USER=u;if(u&&u.id!==was){sync.state='ok';pull()}if(!u){sync={state:'out',at:0,msg:''};if(!L)render()}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&USER)pull()});window.addEventListener('online',()=>{if(USER)push()})}
async function authDo(kind,email,pass){if(!SB)return 'Senkron ayarlanmamış.';try{if(kind==='in'){const {error}=await SB.auth.signInWithPassword({email,password:pass});if(error)throw error;return ''}
const {data,error}=await SB.auth.signUp({email,password:pass});if(error)throw error;if(!data.session)return 'Hesap oluşturuldu. E-postana gelen bağlantıyla onayla, sonra giriş yap.';return ''}
catch(e){const m=String(e&&e.message||e);return /Invalid login/i.test(m)?'E-posta veya şifre hatalı.':/already registered/i.test(m)?'Bu e-posta zaten kayıtlı, giriş yap.':/at least/i.test(m)?'Şifre en az 6 karakter olmalı.':/fetch|network/i.test(m)?'İnternet bağlantısı yok.':m}}

/* ---------- device features ---------- */
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const plug=n=>{if(!CAP)return null;try{return (CAP.registerPlugin&&CAP.registerPlugin(n))||(CAP.Plugins&&CAP.Plugins[n])||null}catch(e){return null}};
const NTTS=NATIVE?plug('TextToSpeech'):null,NSR=NATIVE?plug('SpeechRecognition'):null;
const AHS=NATIVE?plug('AhSpeech'):null;
const AHV=NATIVE?plug('AhVoice'):null;
/* native voices: the plugin ranks the phone's voices (Google high-quality / online first); we only keep the list for the profile picker */
let nVoice={list:[],best:'',google:true,ready:true,loaded:false};
function loadNVoices(){if(!AHV)return;tmo(AHV.voices({lang:LG.bcp,online:navigator.onLine!==false}),6000,null).then(r=>{if(!r)return;nVoice={list:(r.voices||[]).filter(v=>v.installed||v.network).sort((a,b)=>b.score-a.score),best:r.best||'',google:!!r.google,ready:!!r.languageReady,loaded:true};if(view==='me'&&!L)render()}).catch(()=>{})}
setTimeout(loadNVoices,1500);
const hasAudio=()=>!!NTTS||('speechSynthesis' in window);
let sayTimer=0;
function nVoicePicker(){const q=v=>v.quality>=500?'çok yüksek kalite':v.quality>=400?'yüksek kalite':v.quality>=300?'normal kalite':'düşük kalite';
const cur=st.voice||'auto',opts=[['auto','Otomatik (en doğal ses)','']];nVoice.list.slice(0,6).forEach((v,i)=>opts.push(['n:'+v.name,'Ses '+(i+1),(v.network?'çevrimiçi · ':'cihazda · ')+q(v)+(v.name===nVoice.best?' · önerilen':'')]));opts.push(['gtts','Google çevrimiçi','internet gerekir']);
const warn=!nVoice.loaded?'':!nVoice.google?`<p class="note" style="margin-top:8px">Telefonunda Google'ın konuşma motoru yok, bu yüzden ses robotik gelebilir. Kurunca uygulama en doğal sesi kendisi seçer.</p><button class="ghost" style="margin-top:6px" data-vact="google">Google Konuşma Hizmetleri'ni kur</button>`:(!nVoice.list.length||!nVoice.ready)?`<p class="note" style="margin-top:8px">${LG.name} için yüksek kaliteli ses verisi telefonda yok. İndirirsen ses internetsiz de doğal olur.</p><button class="ghost" style="margin-top:6px" data-vact="install">${LG.name} ses verisini indir</button>`:'';
return `<div style="font-weight:800;margin:16px 0 8px">Ses</div><div class="vlist">${opts.map(([k,l,d])=>`<button class="vopt" data-voice="${esc(k)}" aria-pressed="${cur===k}"><b>${esc(l)}</b>${d?`<small>${esc(d)}</small>`:''}</button>`).join('')}</div>${warn}<p class="note" style="margin-top:8px">Bir sese dokununca örnek cümle okunur. Hâlâ robotik geliyorsa farklı bir ses dene ya da <button class="lnk" data-vact="settings">telefonun ses ayarlarını aç</button>.</p>`}
function stopSay(){clearTimeout(sayTimer);sayTimer=0;try{AHV&&AHV.stop().catch(()=>{})}catch(e){}try{NTTS&&NTTS.stop&&NTTS.stop().catch(()=>{})}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}try{if(gAudio){gAudio.pause();gAudio.onended=null}}catch(e){}gQueue=[]}
function sayLater(text,ms){clearTimeout(sayTimer);sayTimer=setTimeout(()=>{sayTimer=0;say(text)},ms)}
function say(text,slow){clearTimeout(sayTimer);sayTimer=0;const r=Math.max(.5,Math.min(1.5,(slow?.7:1)*st.rate));
const w=st.voice||'auto',on=navigator.onLine!==false;if(NATIVE&&w==='gtts'&&on){webSay(text,r);return}
const ntts=()=>{if(NTTS){NTTS.stop&&NTTS.stop().catch(()=>{});NTTS.speak({text,lang:LG.bcp,rate:r,pitch:1,volume:1,category:'ambient'}).catch(()=>webSay(text,r))}else webSay(text,r)};
if(AHV){AHV.speak({text,lang:LG.bcp,rate:r,pitch:1,voice:w.startsWith('n:')?w.slice(2):'',online:on}).catch(()=>{nVoice.ready=false;on?webSay(text,r):ntts()});return}ntts()}
/* web voices: rank installed German voices; fall back to Google's online voice when only robotic ones exist */
let deVoices=[];const vScore=v=>(/natural|neural|online|wavenet/i.test(v.name)?6:0)+(/google/i.test(v.name)?5:0)+(/premium|enhanced|erweitert/i.test(v.name)?5:0)+(new RegExp('^'+LG.bcp.replace('-','[-_]'),'i').test(v.lang)?1:0)+(v.localService===false?1:0)-(/hedda|stefan|desktop|espeak|compact/i.test(v.name)?3:0);
function pickVoice(){try{deVoices=speechSynthesis.getVoices().filter(x=>new RegExp('^'+LG.tl,'i').test(x.lang)).sort((a,b)=>vScore(b)-vScore(a))}catch(e){deVoices=[]}}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.onvoiceschanged=()=>{pickVoice();if(view==='me'&&!L)render()}}catch(e){}}
function webVoice(){const w=st.voice||'auto';if(w==='gtts')return 'gtts';if(w!=='auto'){const v=deVoices.find(x=>x.name===w);if(v)return v}
const best=deVoices[0];if(best&&vScore(best)>=5)return best;return navigator.onLine!==false?'gtts':(best||null)}
let gAudio=null,gQueue=[];
function gChunks(t){const out=[];let cur='';for(const w of String(t).split(/\s+/)){if((cur+' '+w).trim().length>180){out.push(cur.trim());cur=w}else cur+=' '+w}if(cur.trim())out.push(cur.trim());return out}
function gPlay(r,fail){const t=gQueue.shift();if(!t)return;try{if(!gAudio)gAudio=new Audio();gAudio.onended=()=>gPlay(r,fail);gAudio.onerror=()=>{gAudio.onended=null;fail()};
gAudio.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl='+LG.tl+'&ttsspeed='+(r<.9?'0.3':'1')+'&q='+encodeURIComponent(t);gAudio.playbackRate=r>=.9?Math.min(1.5,r):1;const pr=gAudio.play();if(pr&&pr.catch)pr.catch(()=>{gAudio.onended=null;fail()})}catch(e){fail()}}
function synthSay(text,r,v){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=LG.bcp;if(v&&v!=='gtts')u.voice=v;u.rate=r;speechSynthesis.speak(u)}catch(e){}}
function webSay(text,r){try{speechSynthesis.cancel()}catch(e){}try{if(gAudio){gAudio.pause();gAudio.onended=null}}catch(e){}
const v=webVoice();if(v==='gtts'){gQueue=gChunks(text);let done=false;gPlay(r,()=>{if(done)return;done=true;gQueue=[];synthSay(text,r,deVoices[0])});return}synthSay(text,r,v)}
const WSR=window.SpeechRecognition||window.webkitSpeechRecognition;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const tmo=(p,ms,v)=>Promise.race([Promise.resolve(p).catch(()=>v),new Promise(r=>setTimeout(()=>r(v),ms))]);
const SR={ok:!!(AHS||NSR||WSR),busy:false,rec:null,warm:false,stopped:false,cancel:null,
async perm(){if(AHS){const r=await AHS.permission().catch(()=>null);if(!r||!r.granted)throw {code:'denied'};return}if(NSR){let p=await tmo(NSR.checkPermissions(),3000,null);if(!p||p.speechRecognition!=='granted'){p=await NSR.requestPermissions().catch(()=>null);if(!p||p.speechRecognition!=='granted')throw {code:'denied'};await sleep(700)}return}
if(!this.warm&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){try{const m=await navigator.mediaDevices.getUserMedia({audio:true});m.getTracks().forEach(t=>t.stop());this.warm=true;await sleep(250)}catch(e){if(e&&(e.name==='NotAllowedError'||e.name==='SecurityError'))throw {code:'denied'}}}},
async once(onPartial){
/* every native call gets a time limit: the plugin sometimes never answers on a second start, which froze the screen */
if(AHS){let h=null;try{h=await tmo(AHS.addListener('partial',d=>{onPartial&&onPartial(d&&d.text||'')}),1000,null)}catch(e){}
try{const r=await Promise.race([AHS.start({language:LG.bcp}),sleep(20000).then(()=>({timeout:true}))]);if(r&&r.timeout){tmo(AHS.cancel(),800);return ''}return (r&&r.text)||''}
catch(e){const c=e&&e.code;if(c==='denied')throw {code:'denied'};throw {code:c||'native',msg:String(e&&e.message||e)}}
finally{try{h&&h.remove&&h.remove()}catch(e){}}}
if(NSR){const l=await tmo(NSR.isListening(),800,null);if(l&&l.listening){await tmo(NSR.stop(),800);await sleep(300)}
const cancel=new Promise(r=>{this.cancel=()=>r({cancelled:true})});
try{const r=await Promise.race([NSR.start({language:LG.bcp,maxResults:3,partialResults:false,popup:false}),cancel,sleep(10000).then(()=>({cancelled:true}))]);
if(r&&r.cancelled){await tmo(NSR.stop(),800);return ''}return (r&&r.matches&&r.matches[0])||''}
catch(e){const m=String(e&&e.message||e);if(/no match|didn.t understand|timeout|No speech/i.test(m))return '';throw {code:'native',msg:m}}
finally{this.cancel=null}}
try{if(this.rec){this.rec.abort();this.rec=null;await sleep(200)}}catch(e){}
return await new Promise((res,rej)=>{const rec=new WSR();this.rec=rec;rec.lang=LG.bcp;rec.interimResults=true;rec.maxAlternatives=1;let fin='',inter='',err=null,done=false;
const end=v=>{if(done)return;done=true;clearTimeout(tm);this.cancel=null;v&&v.err?rej(v.err):res(v.t)};
const tm=setTimeout(()=>{try{rec.abort()}catch(e){}end({t:(fin||inter).trim()})},15000);
this.cancel=()=>{try{rec.abort()}catch(e){}end({t:(fin||inter).trim()})};
rec.onresult=e=>{inter='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else inter+=t}onPartial&&onPartial((fin+inter).trim())};
rec.onerror=e=>{err=e.error};rec.onend=()=>{if(err==='not-allowed'||err==='service-not-allowed')end({err:{code:'denied'}});else if(err&&err!=='no-speech'&&err!=='aborted')end({err:{code:err}});else end({t:(fin||inter).trim()})};
try{rec.start()}catch(e){end({err:{code:'start',msg:String(e&&e.message||e)}})}})},
async listen(onPartial){if(this.busy){this.stop();return null}this.busy=true;this.stopped=false;
try{stopSay();if(AHV)await tmo(AHV.stop(),800);if(NTTS&&NTTS.stop)await tmo(NTTS.stop(),800);await sleep(NATIVE?400:(this.used?150:350));
await this.perm();let t='';
const tries=AHS?1:3;for(let k=0;k<tries;k++){const t0=Date.now();let err=null;try{t=await this.once(onPartial)}catch(e){err=e}
if(this.stopped)break;const quick=Date.now()-t0<1500;
if(err){if(err.code==='denied'||!quick||k===tries-1)throw err}else if(t||!quick)break;
if(NSR&&!AHS)await tmo(NSR.stop(),800);await sleep(500+k*300)}
this.used=true;return t}
finally{this.busy=false;this.rec=null;this.cancel=null}},
stop(){this.stopped=true;const c=this.cancel;try{if(AHS)tmo(AHS.stop(),800);else if(NSR)tmo(NSR.stop(),800);else if(this.rec)this.rec.stop()}catch(e){}
/* if the recognizer doesn't end by itself shortly, release the button anyway */
setTimeout(()=>{if(this.cancel===c&&c)c()},1200)}};

/* ---------- sound effects (synthesized, no files) ---------- */
let AC=null;
function tone(f,t0,d,type,vol){const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime+t0);g.gain.setValueAtTime(0.0001,AC.currentTime+t0);g.gain.exponentialRampToValueAtTime(vol||.18,AC.currentTime+t0+.015);g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+t0+d);o.connect(g).connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.05)}
function sfx(kind){if(!st.sfx)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
if(kind==='ok'){tone(784,0,.16,'triangle',.2);tone(1175,.09,.28,'triangle',.2)}
else if(kind==='bad'){tone(220,0,.2,'square',.07);tone(165,.12,.32,'square',.07)}
else if(kind==='pop'){tone(988,0,.1,'sine',.15)}
else if(kind==='done'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.3,'triangle',.18));tone(1319,.42,.5,'sine',.14)}
else if(kind==='fail'){[392,330,262].forEach((f,i)=>tone(f,i*.14,.3,'triangle',.12))}}catch(e){}}

/* ---------- AI (optional, user's own API key) ---------- */
const aiKey=()=>lsGet('ah-key','');
const hasAI=()=>!!aiKey();
async function ai(messages,{max=700,system}={}){const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':aiKey(),'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify(Object.assign({model:MODEL,max_tokens:max,messages:typeof messages==='string'?[{role:'user',content:messages}]:messages},system?{system}:{}))});
if(!r.ok){const t=await r.text().catch(()=>'');throw {code:r.status===401?'auth':r.status===429?'rate_limited':r.status===400&&/credit/i.test(t)?'credit':'http',status:r.status}}const d=await r.json();return (d.content||[]).map(c=>c.text||'').join('')}
async function aiJson(prompt,max){const t=await ai(prompt+'\nAntworte nur mit dem JSON, ohne Codeblock und ohne Text davor oder danach.',{max:max||1800});const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw {code:'invalid_json'};return JSON.parse(t.slice(a,b+1))}
const aiErr=e=>e&&e.code==='auth'?'API anahtarı geçersiz. Profil sekmesinden kontrol et.':e&&e.code==='credit'?'API hesabında kredi kalmamış.':e&&e.code==='rate_limited'?'Çok sık istek gönderildi, biraz bekle.':'Bağlantı kurulamadı. İnterneti kontrol et.';

/* ---------- catalog ---------- */
const unitsOf=lv=>[...BASE.filter(u=>u.lv===lv),...st.custom.filter(u=>u.lv===lv).map(u=>Object.assign({d:'Senin konun',f:u.t},u))];
const unitById=id=>BASE.find(u=>u.id===id)||st.custom.find(u=>u.id===id);
const content=u=>u.items?{tip:u.tip,items:u.items}:st.gen[u.id]||null;
let ALL=[],BYDE={};
function rebuild(){ALL=[];BYDE={};for(const u of [...BASE,...st.custom]){const c=content(u);if(!c)continue;for(const [de,tr] of c.items){if(BYDE[de])continue;const trs=String(tr).split('/').map(s=>s.trim()).filter(Boolean);const it={de,tr:trs[0],trs,u:u.id,lv:u.lv,cefr:u.cefr||CEFR[u.lv]};ALL.push(it);BYDE[de]=it}}}
rebuild();
const itemsOf=id=>ALL.filter(i=>i.u===id);
const uDone=id=>st.units[id]||0;
function unlocked(u){const list=unitsOf(u.lv),i=list.findIndex(x=>x.id===u.id);return i<=0||uDone(list[i-1].id)>=LESSONS}
const lvPct=lv=>{const l=unitsOf(lv);return l.length?Math.round(l.reduce((a,u)=>a+Math.min(LESSONS,uDone(u.id)),0)/(l.length*LESSONS)*100):0};
const LVRULE={A1:'Sehr einfache Sätze, höchstens 2 kurze Sätze, nur Präsens.',A2:'Einfache Sätze, höchstens 2 Sätze, Präsens und Perfekt.',B1:'Natürliche Alltagssprache, 2-3 Sätze, auch Nebensätze.',B2:'Natürliches Tempo, 2-3 Sätze, auch Passiv und Konjunktiv II.',C1:'Gehobene, präzise Sprache wie unter Muttersprachlern, 2-4 Sätze.',C2:'Völlig muttersprachlich mit Redewendungen, Ironie und Modalpartikeln, 2-4 Sätze.'};

const genBusy={};
async function genUnit(u){if(content(u))return true;if(!hasAI()){note='Kendi konunu hazırlamak için Profil sekmesine bir API anahtarı ekle.';render();return false}
genBusy[u.id]=true;render();const long=['B2','C1','C2'].includes(CEFR[u.lv]);
try{const r=await aiJson(`Du erstellst Lernmaterial für eine Person mit Muttersprache Türkisch, die ${({de:'Deutsch',en:'Englisch',ru:'Russisch'})[COURSE]} lernt.
Niveau: ${CEFR[u.lv]} (GER). Thema: ${u.t}.
Antworte NUR mit JSON in genau dieser Form:
{"tip":"<Türkçe, 2-4 kısa cümlelik dilbilgisi veya kullanım notu, içinde bir ${LG.name} örnek>","items":[{"de":"<Satz auf ${({de:'Deutsch',en:'Englisch',ru:'Russisch'})[COURSE]}>","tr":["<en iyi Türkçe karşılık>","<alternatif>"]}]}
Regeln: genau 14 items. 4 Wörter oder feste Wendungen (Nomen immer mit Artikel), 10 vollständige, natürliche Sätze typisch für Niveau ${CEFR[u.lv]}. Sätze höchstens ${long?16:11} Wörter. "tr": 1 bis 3 natürliche türkische Übersetzungen. Keine Anführungszeichen in den Texten, keine Klammern, keine Duplikate.`,2200);
const seen=new Set();const items=(r&&Array.isArray(r.items)?r.items:[]).map(x=>{const de=String(x&&x.de||'').replace(/\s+/g,' ').trim();const tr=(Array.isArray(x&&x.tr)?x.tr:[x&&x.tr]).map(t=>String(t||'').replace(/\//g,',').trim()).filter(Boolean).slice(0,3);return de&&tr.length?[de,tr.join('/')]:null}).filter(x=>x&&!seen.has(x[0])&&seen.add(x[0])&&!BYDE[x[0]]);
if(items.length<8)throw {code:'thin'};st.gen[u.id]={tip:String(r.tip||'').trim(),items};save();rebuild();delete genBusy[u.id];return true}
catch(e){delete genBusy[u.id];note=e&&e.code==='thin'||e&&e.code==='invalid_json'?'Ders hazırlanamadı, tekrar dene.':aiErr(e);render();return false}}

/* ---------- shell ---------- */
let expanded=null,view='learn',wordQ='',confirmReset=false,openTip=null,newTopic='',authMsg='',authBusy=false,remMsg='';
const TABS=[['learn','Öğren','map'],['practice','Pratik','gym'],['quests','Görevler','star'],['words','Kelimeler','book'],['me','Profil','me']];
function nav(){const cur=view==='chat'?'practice':view;const h=TABS.map(([k,l,i])=>`<button class="tab" data-tab="${k}" aria-current="${cur===k}">${I[i]}<span>${l}</span></button>`).join('');$('#tabs').innerHTML=h;$('#rail').innerHTML=`<div class="brand">${brezi()}<span>Solo Lingo</span></div><button class="coursebtn wide" data-coursepick="1">${LG.flag} ${LG.name}<small>Dil değiştir</small></button>`+h;
const lv=LEVELS.find(l=>l.k===st.level);$('#top').innerHTML=`<button class="coursebtn" data-coursepick="1" aria-label="Dil seç: şu an ${LG.name}"><span class="cflag">${LG.flag}</span><span>${lv.cefr}</span></button><span class="stat" style="color:#f07d00" title="Günlük seri">${I.flame}${st.streak}</span><span class="stat" style="color:#3a8be0" title="Seri dondurma">${I.snow}${st.freezes}</span><span class="stat" style="color:var(--sunInk)" title="Bugünkü XP">${I.bolt}${todayXp()}</span>`}
const GREET=[['Hallo! Schön, dass du da bist.','Merhaba! İyi ki geldin.'],["Los geht's!",'Hadi başlayalım!'],['Übung macht den Meister.','Usta olmak için pratik şart.'],['Heute lernen wir etwas Neues.','Bugün yeni bir şey öğreniyoruz.']];
function questList(compact){const d=day();return quests().map(q=>{const Q=QDEF[q],n=Q.n(),v=Math.min(n,Q.v(d)),ok=d.claimed.includes(q);return `<div class="quest${ok?' ok':''}"><div class="qtop"><b>${esc(Q.t(n))}</b><span>${ok?'✓':v+'/'+n}</span></div><div class="pbar" style="--lc:${ok?'var(--ok)':'var(--sun)'}"><i style="width:${v/n*100}%"></i></div></div>`}).join('')}
function side(){const x=todayXp(),p=Math.min(1,x/st.goal),C=2*Math.PI*44,g=GREET[new Date().getDate()%GREET.length];
$('#side').innerHTML=`<div style="display:flex;gap:10px;align-items:flex-end">${brezi(p>=1?'wow':'happy')}<div class="bubble">${esc(g[0])}<small>${esc(g[1])}</small></div></div>
<div class="card" style="margin-top:16px;display:flex;gap:14px;align-items:center"><svg width="104" height="104" viewBox="0 0 104 104" style="flex:none"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="52" cy="52" r="44" fill="none" stroke="var(--sun)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}" transform="rotate(-90 52 52)"/><text x="52" y="52" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="var(--ink)">${x}</text><text x="52" y="72" text-anchor="middle" font-size="13" fill="var(--mute)">/ ${st.goal} XP</text></svg><div><div class="lbl">Günlük hedef</div><div style="font-weight:800">${p>=1?'Bugün tamam!':'Kalan '+(st.goal-x)+' XP'}</div></div></div>
<div class="card" style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px"><div><div class="big" style="color:#f07d00">${st.streak}</div><div class="lbl">gün seri</div></div><div><div class="big" style="color:#3a8be0">${st.freezes}</div><div class="lbl">seri dondurma</div></div></div>
<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:6px">Günlük görevler</div>${questList(true)}</div>
<div style="margin-top:12px">${syncBadge()}</div>`}
function syncBadge(){if(sync.state==='off')return '';if(sync.state==='out')return '<span class="sync"><i></i>Giriş yapılmadı, ilerleme bu cihazda</span>';if(sync.state==='err')return '<span class="sync err"><i></i>Senkron bekliyor</span>';return `<span class="sync on"><i></i>Senkron açık${sync.at?' · '+new Date(sync.at).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):''}</span>`}
function week(){const t=today(),ds=[...Array(7)].map((_,i)=>addDays(t,i-6)),v=ds.map(d=>st.days[d]||0),m=Math.max(st.goal,...v),N=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
return `<div class="week">${ds.map((d,i)=>`<div class="bar ${d===t?'today':''} ${v[i]?'':'zero'}"><span>${v[i]||''}</span><i style="height:${Math.max(6,v[i]/m*76)}px"></i>${N[pd(d).getDay()]}</div>`).join('')}</div>`}

function srErr(e){const c=e&&e.code;if(c==='denied')return NATIVE?'Mikrofon izni verilmedi. Telefon ayarlarından izin verebilirsin.':'Mikrofon izni verilmedi. Adres çubuğundaki kilit simgesinden mikrofona izin ver.';
if(c==='network')return 'Tarayıcı ses tanıma sunucusuna bağlanamadı. Bu özellik Chrome ve Edge’de çalışır; Brave, Opera ve Firefox desteklemiyor.';
if(c==='audio-capture')return 'Mikrofon bulunamadı. Bilgisayarına mikrofon bağlı mı?';
if(c==='language-not-supported')return 'Bu tarayıcı '+LG.name+' ses tanımayı desteklemiyor. Chrome veya Edge dene.';
return 'Ses tanıma başlatılamadı ('+(c||'?')+'). Tekrar dokun.'}
/* ---------- app updates (Android) ---------- */
const PAGES='https://erendevv.github.io/almanca-hatti/',APK_URL='https://github.com/Erendevv/almanca-hatti/releases/download/latest/AlmancaHatti.apk';
const upd={local:0,remote:0,msg:''};
async function getBuild(u){try{const r=await fetch(u,{cache:'no-store'});return (await r.json()).build||0}catch(e){return 0}}
async function checkUpdate(manual){if(!NATIVE)return;upd.local=upd.local||await getBuild('version.json');upd.remote=await getBuild(PAGES+'version.json?t='+Date.now());
upd.msg=!upd.remote?'Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.':upd.remote>upd.local?'':'Uygulama güncel.';if(!L)render()}
const hasUpd=()=>NATIVE&&upd.local>0&&upd.remote>upd.local;
function updBanner(){return hasUpd()?`<div class="updbar"><div><b>Yeni sürüm hazır</b><span>Sürüm ${upd.remote} · ilerlemen silinmez</span></div><button class="go" data-update="1">İndir ve kur</button></div>`:''}
function updCard(){if(!NATIVE)return '';return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Uygulama sürümü</div><p class="note" style="margin:6px 0 10px">Kurulu sürüm: ${upd.local||'?'}${upd.msg?' · '+esc(upd.msg):''}</p><div class="row2">${hasUpd()?'<button class="go" data-update="1">İndir ve kur</button>':'<button class="ghost" data-update="check">Güncellemeleri denetle</button>'}</div><p class="note" style="margin-top:8px">İndirme bitince bildirime dokun ve Güncelle’ye bas. Aynı imzayla derlendiği için verilerin korunur.</p></div>`}
function render(){day();nav();side();$('#main').innerHTML=updBanner()+({learn:learnV,practice:practiceV,chat:chatV,quests:questsV,words:wordsV,me:meV})[view]();if(view==='chat')chatBind()}

/* ---------- learn ---------- */
function learnV(){const lv=LEVELS.find(l=>l.k===st.level)||LEVELS[0],list=unitsOf(lv.k);let curFound=false;
const chips=`<div class="levels">${LEVELS.map(l=>`<button class="lv" data-level="${l.k}" aria-pressed="${st.level===l.k}" style="--lc:${l.c}" title="${esc(l.t)}"><i>${l.n}</i><small>${l.k==='S1'?'Giriş':l.cefr}${unitsOf(l.k).length?' · %'+lvPct(l.k):''}</small></button>`).join('')}</div>`;
const have=list.filter(u=>!u.custom).length;let lockNote=false;const misN=st.mistakes.filter(d=>BYDE[d]).length;const misCard=misN>=5?`<button class="miscard" data-prac="mistakes"><span>🩹</span><span><b>${misN} hatan seni bekliyor</b><small>Kısa bir tekrar dersiyle düzelt</small></span><span class="go sm">Tekrar et</span></button>`:'';
const info=`<div class="lvinfo" style="--lc:${lv.c}"><div><h2>${lv.n+'. bölüm · '+esc(lv.t)}</h2><p>${esc(lv.d)}${lv.total?` · ${lv.total} ünite`:''}</p><div class="pbar"><i style="width:${lvPct(lv.k)}%"></i></div></div>${brezi(lvPct(lv.k)>=100?'wow':'happy')}</div>`;
const info2=misCard;
const pending=lv.total&&have<lv.total?`<div class="empty" style="margin-top:18px">${have?`Bu bölümün ${have}/${lv.total} ünitesi hazır. `:''}Kalan ${lv.total-have} ünite sonraki güncellemelerle eklenecek.</div>`:'';
const units=list.map((u,ui)=>{const done=uDone(u.id),open=unlocked(u),complete=done>=LESSONS,c=content(u),busy=genBusy[u.id];
const btns=[];if(c&&c.tip)btns.push(`<button class="pill" data-tip="${u.id}">${openTip===u.id?'Notu kapat':'Not'}</button>`);
if(!open)btns.push(`<button class="pill" data-skip="${u.id}">Atla</button>`);else if(complete)btns.push(st.leg[u.id]?'<span class="pill" style="background:var(--lc);color:#2b2440">Efsane</span>':`<button class="pill" data-leg="${u.id}">Efsane ol</button>`);
const sts=[...Array(LESSONS+1).keys()].map(li=>{const isT=li===LESSONS;let cls='lock';if(open){if(isT)cls=complete?'done':'lock';else if(li<done)cls='done';else if(li===done&&!curFound){cls='cur';curFound=true}}
const label=isT?'Ünite sonu':(li+1)+'. durak · '+LN[li],sub=isT?(complete?'Ünite tamam':LESSONS+' dersi bitir'):li<done?'Tamamlandı':cls==='cur'?(busy?'Brezi dersi hazırlıyor…':c?'Sıradaki durak':'İlk açılışta hazırlanır'):'Kilitli';
const act=cls==='cur'?(busy?'<span class="spin"></span>':`<button class="go" data-start="${u.id}:${li}">Başla</button>`):cls==='done'&&!isT?`<button class="ghost sm" data-start="${u.id}:${li}">Tekrar</button>`:'';
return `<div class="st ${cls} ${isT?'trophy':''}"><div class="dot">${cls==='done'?I.check:cls==='cur'?I.play:''}</div><div class="sl"><div><b>${label}</b><small>${sub}</small></div>${act}${cls==='cur'?brezi():''}</div></div>`}).join('');
const summary=!open?(lockNote?'':(lockNote=true,`<p class="note" style="margin:10px 0 0 4px">Sonraki üniteler öncekini bitirince açılır. Biliyorsan <b>Atla</b> ile test çözüp geçebilirsin.</p>`)):complete&&expanded!==u.id?`<p class="note" style="margin:10px 0 0 4px">${I.check.replace('<svg','<svg width="14" height="14"')} Tamamlandı · <button class="link" data-expand="${u.id}">durakları göster</button></p>`:'';
const showSt=open&&(!complete||expanded===u.id);
return `<section class="unit" style="--lc:${lv.c}" id="u-${u.id}"><div class="uhead"><div class="uno">${ui+1}</div><div><h2>${esc(u.t)}</h2><p>${esc(u.d||'')}${u.cefr?` · ${u.cefr}`:''}</p></div><div class="ubtns">${btns.join('')}</div></div>${openTip===u.id&&c?`<div class="tip"><b>Brezi'nin notu</b><br>${esc(c.tip)}</div>`:''}${showSt?`<div class="stations">${sts}</div>`:summary}</section>`}).join('');
return `<div class="wrap"><div class="head"><h1>Öğren</h1></div>${chips}${info}${info2}${note?`<p class="note" style="margin-top:12px">${esc(note)}</p>`:''}${units}${pending}
${hasAI()?`<div class="card" style="margin-top:30px"><div style="font-weight:800">Kendi konunu ekle</div><p class="note" style="margin:2px 0 10px">API anahtarınla bu bölümde sana özel bir ünite hazırlanır.</p><form class="addunit" id="addf"><input type="text" id="topic" maxlength="60" placeholder="Konu yaz" value="${esc(newTopic)}"><button class="go">Ekle</button></form></div>`:''}</div>`}

/* ---------- practice ---------- */
const learned=()=>ALL.filter(i=>st.items[i.de]&&st.items[i.de].seen);
function practiceV(){const L0=learned(),due=L0.filter(i=>(st.items[i.de].due||'')<=today()),mis=st.mistakes.filter(d=>BYDE[d]);
const cards=[['mistakes','Hatalarını tekrar et',mis.length?mis.length+' ifade seni bekliyor':'Şu an hatan yok, harika!','redo','#ff7b7f',mis.length>0],
['due','Zamanı gelenler',due.length+' ifadenin tekrar zamanı geldi','clock','#ffc93c',due.length>0],
['cards','Kelime kartları','Kartı çevir, bildiğini işaretle','book','#ffa26b',L0.length>=4],
['weak','Zayıf kelimeler','En az bildiğin 8 ifade','gym','#ffb347',L0.length>=4],
['listen','Dinleme pratiği','Duyduğunu yerleştir','ear','#7cb8ff',L0.length>=4&&hasAudio()],
['speak','Konuşma pratiği',SR.ok?'Mikrofona '+LG.name+' söyle':'Bu tarayıcıda ses tanıma yok','mic','#7fd69a',L0.length>=4&&SR.ok],
['legend','Efsane karışık test','Hata hakkı yok, +20 XP','star','#ff8cc0',L0.length>=8]];
if(hasAI())cards.push(['chat','AI sohbet','Kendi API anahtarınla rol yapma','chat','#b996ff',true],['story','AI hikaye','Kendi API anahtarınla kısa hikaye','open','#9aa6ff',true]);
const sc=todayScn(),cd=st.coach||{},doneT=sc&&cd[sc.id]===today();
const hero=sc?`<div class="coachhero"><div class="chtop"><span class="chic">${sc.ic}</span><div><small>Sıradaki konuşma · ${SCN.indexOf(sc)+1}/${SCN.length} · ${esc(sc.lv)}</small><h2>${esc(sc.t)}</h2></div></div><p>${esc(sc.intro)} Karşındakine sesli cevap ver; takılırsan Türkçe yardım alırsın.</p><div class="row2"><button class="go" data-coach="${sc.id}">${doneT?'Tekrar konuş':'Konuşmaya başla'}</button>${doneT?'<span class="chdone">✓ Bugün tamamlandı</span>':`<span class="note">${sc.turns.length} tur · 5–10 dk</span>`}</div></div>
<div class="chips scnlist" role="list">${SCN.map((x,i)=>`<button class="chip" data-coach="${x.id}" role="listitem" aria-current="${x===sc}">${i+1}. ${x.ic} ${esc(x.t)}${cd[x.id]?' ✓':''}</button>`).join('')}</div>`:'';
const blitz=`<button class="blitzcard" data-prac="blitz"><span class="bz">⚡</span><span><b>Hızlı tur</b><span>60 saniyede kaç kelime bilirsin? Seri yaptıkça süre kazan.</span></span><span class="bbest"><small>Rekor</small>${st.blitz||0}</span></button>`;
return `<div class="wrap"><div class="head"><h1>Pratik</h1><p>Konuş, yarış, tekrar et. Öğrendiğin ${L0.length} ifadeden sana özel.</p></div>${hero}${blitz}<h3 class="psub">Tekrar</h3>${L0.length?'':`<div class="empty" style="margin-top:12px">${brezi()}<br>Önce Öğren sekmesinden bir ders bitir, sonra burada tekrar ederiz.</div>`}<div class="grid2" style="margin-top:10px">${cards.map(([k,t,s,ic,c,on])=>`<button class="pcard" data-prac="${k}" style="--pc:${c}" ${on?'':'disabled'}><span class="pico">${I[ic]}</span><span><b>${t}</b><span>${s}</span></span></button>`).join('')}</div></div>`}

/* ---------- quests & badges ---------- */
/* ---------- weekly league (optional, needs supabase/leaderboard.sql) ---------- */
let board={rows:null,err:'',at:0,busy:false};
const boardRow=()=>({user_id:USER.id,name:st.board.name,week:weekStart(),week_xp:weekXp(),total_xp:st.xp,streak:st.streak,course:COURSE,updated_at:new Date().toISOString()});
async function pushBoard(){if(!SB||!USER||!st.board||!st.board.on||!st.board.name)return;try{const {error}=await SB.from('board').upsert(boardRow());if(error)throw error}catch(e){if(/board|relation|schema/i.test(String(e&&e.message)))board.err='setup'}}
async function loadBoard(force){if(!SB||!USER||board.busy)return;if(!force&&board.rows&&Date.now()-board.at<60000)return;board.busy=true;
try{if(st.board.on)await pushBoard();const {data,error}=await SB.from('board').select('user_id,name,week_xp,streak,course').eq('week',weekStart()).order('week_xp',{ascending:false}).limit(30);if(error)throw error;board.rows=data||[];board.err='';board.at=Date.now()}
catch(e){board.err=/board|relation|schema|exist/i.test(String(e&&e.message))?'setup':'net';board.at=Date.now();if(!board.rows)board.rows=[]}board.busy=false;if(view==='quests'&&!L)render()}
function boardV(){if(!SB)return '';const left=7-((new Date().getDay()+6)%7);
const head=`<div class="lghead"><div><h2>Haftalık lig</h2><p class="note">Pazartesi sıfırlanır · ${left===1?'son gün':left+' gün kaldı'} · Bu hafta ${weekXp()} XP</p></div><span class="lgcup">🏆</span></div>`;
if(!USER)return `<div class="card league">${head}<p>Ailenle yarışmak için Profil'den giriş yap.</p><button class="ghost" data-tab="me">Profil'e git</button></div>`;
if(!st.board.on)return `<div class="card league">${head}<p>Bir takma ad seç, haftalık XP'ni ailenle karşılaştır.</p><form id="bjoin" class="lgjoin"><input id="bname" maxlength="24" placeholder="Takma adın" value="${esc(st.board.name||'')}" autocomplete="nickname"><button class="go">Lige katıl</button></form><p class="note" style="margin-top:6px">Takma adın ve XP'n, uygulamaya giriş yapan herkese görünür.</p></div>`;
if(board.err==='setup')return `<div class="card league">${head}<p>Lig tablosu henüz kurulmadı. Supabase'de <b>supabase/leaderboard.sql</b> dosyasını bir kez çalıştırmak gerekiyor.</p></div>`;
if(!board.rows){setTimeout(()=>loadBoard(),0);return `<div class="card league">${head}<p><span class="spin"></span> Yükleniyor…</p></div>`}
setTimeout(()=>loadBoard(),0);
const FL={de:'🇩🇪',en:'🇬🇧',ru:'🇷🇺'},MED=['🥇','🥈','🥉'];
const rows=board.rows.map((r,k)=>`<li class="${r.user_id===USER.id?'me':''}"><span class="lgr">${MED[k]||k+1}</span><span class="lgn">${esc(r.name)} <small>${FL[r.course]||''}${r.streak?` · 🔥${+r.streak}`:''}</small></span><b>${+r.week_xp} XP</b></li>`).join('');
return `<div class="card league">${head}${board.rows.length?`<ol class="lglist">${rows}</ol>`:'<p>Bu hafta henüz kimse XP kazanmadı. İlk sen ol!</p>'}${board.err==='net'?'<p class="note">İnternet yok, liste güncellenemedi.</p>':''}<div class="row2" style="justify-content:space-between;margin-top:10px"><button class="lnk" data-bref="1">Yenile</button><button class="lnk" data-bleave="1">Ligden çık</button></div></div>`}
function questsV(){const isOn=b=>!!st.badges[b[0]]||b[3]();const got=BADGES.filter(isOn).length;const BL=BADGES.map((b,k)=>[b,k,isOn(b)?2:b[5]?b[5]()[0]/b[5]()[1]:0]).sort((x,y)=>y[2]-x[2]||x[1]-y[1]).map(x=>x[0]);
return `<div class="wrap"><div class="head"><h1>Görevler</h1><p>Her gün 3 yeni görev. Tamamlanan her görev +10 XP.</p></div>
${boardV()}<div class="card" style="margin-top:12px">${questList()}</div>
<h2 style="font-size:22px;margin:28px 0 4px">Rozetler</h2><p class="note" style="margin:0 0 12px">${got}/${BADGES.length} rozet kazanıldı</p>
<div class="badges">${BL.map(([id,t,d,ok,ic,pr])=>{const on=!!st.badges[id]||ok();const p=!on&&pr?pr():null;return `<div class="badge${on?' on':''}"><div class="bico">${ic||'⭐'}</div><b>${esc(t)}</b><small>${esc(d)}</small>${p?`<div class="bprog"><i style="width:${Math.round(p[0]/p[1]*100)}%"></i></div><small class="bnum">${p[0].toLocaleString('tr-TR')} / ${p[1].toLocaleString('tr-TR')}</small>`:on&&st.badges[id]?`<small class="bnum">${esc(String(st.badges[id]).split('-').reverse().join('.'))}</small>`:''}</div>`}).join('')}</div>
<h2 style="font-size:22px;margin:28px 0 8px">İstatistikler</h2>
<div class="grid2"><div class="card"><div class="big">${st.stats.lessons}</div><div class="lbl">ders bitirildi, ${st.stats.perfect} hatasız</div></div><div class="card"><div class="big">${st.stats.correct}</div><div class="lbl">doğru cevap</div></div><div class="card"><div class="big">${st.stats.listen}</div><div class="lbl">dinleme alıştırması</div></div><div class="card"><div class="big">${st.stats.speak}</div><div class="lbl">sesli cevap</div></div></div></div>`}

/* ---------- words ---------- */
function wordsV(){const L0=learned(),q=norm(wordQ),list=L0.filter(i=>!q||norm(i.de).includes(q)||i.trs.some(t=>norm(t).includes(q)));
return `<div class="wrap"><div class="head" style="display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap"><div><h1>Kelime defteri</h1><p>${L0.length} / ${ALL.length} ifade öğrenildi.</p></div>${L0.length>=4?'<button class="go" data-prac="cards">Kartlarla çalış</button>':''}</div><input type="search" id="wq" placeholder="${LG.name} veya Türkçe ara" value="${esc(wordQ)}" style="margin:12px 0">
${L0.length?`<div>${list.slice(0,400).map(i=>{const s=st.items[i.de].s||0;return `<div class="wrow"><button class="icon" data-say="${esc(i.de)}" aria-label="Dinle">${I.spk}</button><div><b>${esc(i.de)}</b><span class="tag" style="--lc:${LC[i.lv]}">${i.cefr}</span><small>${esc(i.trs.join(', '))}</small></div><div class="str">${[1,2,3,4,5].map(n=>`<i class="${s>=n?'on':''}"></i>`).join('')}</div></div>`}).join('')||'<p class="note">Eşleşen ifade yok.</p>'}</div>`:'<div class="empty">Ders bitirdikçe kelimeler burada birikir.</div>'}</div>`}

/* ---------- profile ---------- */
function accountCard(){if(!SB)return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Hesap ve senkron</div><p class="note" style="margin:4px 0 0">Senkron henüz ayarlanmamış. İlerlemen bu cihazda saklanıyor.</p></div>`;
if(USER)return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Hesap ve senkron</div><p style="margin:4px 0 8px">${esc(USER.email||'')}</p>${syncBadge()}${sync.msg?`<p class="err">${esc(sync.msg)}</p>`:''}<div class="row2"><button class="ghost" data-sync="1">Şimdi senkronla</button><button class="ghost" data-logout="1">Çıkış yap</button></div></div>`;
return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Hesap ve senkron</div><p class="note" style="margin:4px 0 0">Giriş yaparsan telefon ve bilgisayarda aynı ilerlemeyi görürsün.</p>${authForm()}</div>`}
const authForm=()=>`<form class="authf" id="authf"><input type="email" id="aemail" autocomplete="email" placeholder="E-posta" required><input type="password" id="apass" autocomplete="current-password" placeholder="Şifre (en az 6 karakter)" minlength="6" required>${authMsg?`<p class="${/oluşturuldu/.test(authMsg)?'note':'err'}" style="margin:0">${esc(authMsg)}</p>`:''}<div class="row2"><button class="go" data-auth="in" ${authBusy?'disabled':''}>Giriş yap</button><button class="ghost" data-auth="up" ${authBusy?'disabled':''}>Hesap oluştur</button>${authBusy?'<span class="spin"></span>':''}</div></form>`;
function remindCard(){const r=st.remind,tm=pad(r.h)+':'+pad(r.m);
if(!NLN)return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Günlük hatırlatma</div><p class="note" style="margin:4px 0 0">Hatırlatma bildirimleri telefon uygulamasında çalışır.</p></div>`;
return `<div class="card" style="margin-top:12px"><div style="font-weight:800">Günlük hatırlatma</div><p class="note" style="margin:4px 0 10px">Her gün seçtiğin saatte Brezi sana hatırlatır.</p><div class="row2"><div class="chips"><button class="chip" data-rem="1" aria-pressed="${r.on}">Açık</button><button class="chip" data-rem="0" aria-pressed="${!r.on}">Kapalı</button></div><input type="time" id="remt" value="${tm}" class="timein"></div>${remMsg?`<p class="note">${esc(remMsg)}</p>`:''}</div>`}
function meV(){const tot=unitsDone(),legs=Object.keys(st.leg).length,k=aiKey();
return `<div class="wrap"><div class="head"><h1>Profil</h1><p>Reklam yok, can sınırı yok, her şey ücretsiz.</p></div>
${accountCard()}${remindCard()}${updCard()}
<div class="grid2" style="margin-top:12px"><div class="card"><div class="big">${st.xp}</div><div class="lbl">toplam XP</div></div><div class="card"><div class="big" style="color:#f07d00">${st.streak}</div><div class="lbl">gün seri, en iyi ${st.best}</div></div><div class="card"><div class="big">${tot}</div><div class="lbl">ünite tamamlandı</div></div><div class="card"><div class="big">${learnedCount()}</div><div class="lbl">ifade öğrenildi, ${legs} efsane ünite</div></div></div>
<div class="card" style="margin-top:12px"><div style="font-weight:800">Bölümler</div>${LEVELS.filter(l=>unitsOf(l.k).length).map(l=>`<div style="display:grid;grid-template-columns:96px minmax(0,1fr) 48px;gap:10px;align-items:center;margin-top:10px;--lc:${l.c}"><b>${l.n+'. '+l.cefr}</b><div class="pbar" style="margin:0"><i style="width:${lvPct(l.k)}%"></i></div><span class="note" style="text-align:right">%${lvPct(l.k)}</span></div>`).join('')}</div>
<div class="card" style="margin-top:12px"><div style="font-weight:800">Haftalık XP</div>${week()}</div>
<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:8px">Günlük hedef</div><div class="chips">${[[10,'Rahat'],[20,'Normal'],[30,'Ciddi'],[50,'Yoğun']].map(([g,l])=>`<button class="chip" data-goal="${g}" aria-pressed="${st.goal===g}">${l} · ${g} XP</button>`).join('')}</div>
<div style="font-weight:800;margin:16px 0 8px">Konuşma hızı</div><div class="chips">${[[.8,'Yavaş'],[1,'Normal'],[1.2,'Hızlı']].map(([r,l])=>`<button class="chip" data-rate="${r}" aria-pressed="${st.rate===r}">${l}</button>`).join('')}</div>${NATIVE?nVoicePicker():!hasAudio()?'':`<div style="font-weight:800;margin:16px 0 8px">Ses (web)</div><div class="chips">${[['auto','Otomatik (en iyisi)'],['gtts','Google (çevrimiçi)'],...deVoices.slice(0,6).map(v=>[v.name,v.name.replace(/^(Microsoft|Google)\s+/,'').replace(/\s*-\s*German.*$/i,'').replace(/\s*\(.*?\)\s*/g,' ').trim()])].map(([k,l])=>`<button class="chip" data-voice="${esc(k)}" aria-pressed="${(st.voice||'auto')===k}">${esc(l)}</button>`).join('')}</div><p class="note" style="margin-top:6px">Telaffuz kötüyse Google'ı dene. Bilgisayardaki sesler tarayıcıya göre değişir.</p>`}
<div style="font-weight:800;margin:16px 0 8px">Ses efektleri</div><div class="chips"><button class="chip" data-sfx="1" aria-pressed="${st.sfx}">Açık</button><button class="chip" data-sfx="0" aria-pressed="${!st.sfx}">Kapalı</button></div>
<p class="note" style="margin:16px 0 0">Seri dondurma: bir gün kaçırırsan otomatik kullanılır. Her 7 günlük seride bir tane kazanırsın, en fazla 3.</p></div>
<details class="card" style="margin-top:12px"${k?' open':''}><summary style="font-weight:800;cursor:pointer">Gelişmiş: kendi API anahtarın (isteğe bağlı, ücretli)</summary><p class="note" style="margin:8px 0 10px">Uygulamanın tamamı ücretsiz çalışır. İstersen Anthropic API anahtarı ekleyerek AI sohbet, cevap açıklama ve AI hikaye özelliklerini açabilirsin; kullanım API hesabından ücretlendirilir. Anahtar sadece bu cihazda saklanır.</p>
<form class="addunit" id="keyf"><input type="password" id="akey" autocomplete="off" placeholder="${k?'Kayıtlı: '+esc(k.slice(0,10))+'…':'sk-ant-…'}"><button class="go">${k?'Değiştir':'Kaydet'}</button></form>${k?'<div class="row2"><button class="ghost" data-keytest="1">Test et</button><button class="ghost" data-keydel="1">Anahtarı sil</button><span id="keymsg" class="note"></span></div>':''}
${k?`<div style="font-weight:800;margin:16px 0 8px">Sohbette Türkçe çeviri</div><div class="chips"><button class="chip" data-showtr="1" aria-pressed="${st.showTr}">Göster</button><button class="chip" data-showtr="0" aria-pressed="${!st.showTr}">Gizle</button></div>`:''}</details>
<div class="card" style="margin-top:12px"><div style="font-weight:800">İlerlemeyi sıfırla</div>${confirmReset?'<div class="row2"><span>Tüm XP, seri ve dersler silinecek. Emin misin?</span><button class="go" style="background:var(--coral);color:#fff;box-shadow:none" data-reset="yes">Evet, sıfırla</button><button class="ghost" data-reset="no">Vazgeç</button></div>':'<div class="row2"><button class="ghost" data-reset="ask">Sıfırla</button></div>'}</div></div>`}

/* ---------- reminders (free, on-device) ---------- */
const NLN=NATIVE?plug('LocalNotifications'):null;
const REM_TXT=[['Brezi seni bekliyor!','Günlük '+LG.name+' dersini yapmadın. 5 dakika yeter.'],['Serini koru!','Bugünkü dersini bitir, serin bozulmasın.'],['Hallo! Zeit für Deutsch.','Bugün birkaç yeni ifade öğrenelim mi?']];
async function applyRemind(){if(!NLN)return;try{await NLN.cancel({notifications:[{id:1}]}).catch(()=>{});if(!st.remind.on)return;
let p=await NLN.checkPermissions();if(p.display!=='granted')p=await NLN.requestPermissions();if(p.display!=='granted'){st.remind.on=false;save();remMsg='Bildirim izni verilmedi. Telefon ayarlarından izin verebilirsin.';return}
const t=REM_TXT[Math.floor(Math.random()*REM_TXT.length)];await NLN.schedule({notifications:[{id:1,title:t[0],body:t[1],schedule:{on:{hour:st.remind.h,minute:st.remind.m},allowWhileIdle:false},smallIcon:'ic_stat_notify',iconColor:'#FFC93C'}]});remMsg='Hatırlatma her gün '+pad(st.remind.h)+':'+pad(st.remind.m)+' için kuruldu.'}catch(e){remMsg='Hatırlatma kurulamadı.'}}

/* ---------- onboarding ---------- */
function onboard(){if(st.onboarded||!$('#ov').hidden)return;const m=$('#modal');m.hidden=false;
const opts=[['S1','Sıfırdan başla','Giriş bölümü: hiç '+LG.name+' bilmiyorum'],['S2','Biraz biliyorum','A1, 1. kısım: selamlaşma ve temel kelimeleri biliyorum'],['S3','Temel cümleleri kurabiliyorum','A1, 2. kısım'],['S4','Günlük konuşmayı anlıyorum','A2 bölümü'],['S5','Orta seviyeyim','B1 bölümü: kendimi rahat ifade edebiliyorum'],['S7','İyi seviyeyim','B2 bölümü: tartışabiliyor, haber okuyabiliyorum']];
m.innerHTML=`<div class="mbox"><div style="display:flex;gap:12px;align-items:center">${brezi('wow')}<div><h2 style="font-size:26px">${LG.hello}! Ben Brezi.</h2><p class="note" style="margin:4px 0 0">Nereden başlayalım? Bölümler arasında istediğin zaman geçebilirsin.</p></div></div><div class="lvpick">${opts.filter(([k])=>LEVELS.some(l=>l.k===k)).map(([k,t,d])=>`<button data-onb="${k}" style="--lc:${LC[k]}"><i>${LEVELS.find(l=>l.k===k).n}</i><span><b>${esc(t)}</b><small>${esc(d)}</small></span></button>`).join('')}</div>${SB&&!USER?`<details style="margin-top:16px"><summary class="note" style="font-weight:700">Zaten hesabın var mı? Giriş yap</summary>${authForm()}</details>`:''}</div>`}


/* ---------- course picker ---------- */
function courseDone(c){const u=c===COURSE?st.units:((st.bank||{})[c]||{}).units||{};return Object.values(u).filter(v=>v>=LESSONS).length}
function coursePick(){const m=$('#modal');m.hidden=false;
m.innerHTML=`<div class="mbox"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h2 style="font-size:24px">Hangi dili çalışalım?</h2><button class="icon" data-mclose="1" aria-label="Kapat">${I.x}</button></div>
<p class="note" style="margin:4px 0 12px">Her dilin ilerlemesi ayrı tutulur. Serin ve XP’n ortak.</p><div class="lvpick">${Object.entries(LANGS).map(([c,L2])=>{const tot=L2.levels.reduce((a,l)=>a+l.total,0),d=courseDone(c);
return `<button data-course="${c}" aria-current="${c===COURSE}"><i class="cflag">${L2.flag}</i><span><b>${L2.name}${c===COURSE?' · şu an':''}</b><small>${L2.levels.length} bölüm · ${tot} ünite${d?` · ${d} ünite bitti`:''}</small></span></button>`}).join('')}</div></div>`}
function switchCourse(c){if(!LANGS[c])return;$('#modal').hidden=true;if(c===COURSE)return;stopSay();save();lsSet('ah-course',c);setTimeout(()=>location.reload(),150)}
/* ---------- chat ---------- */
const SCEN=[
['A1','cafe','Kafede','Sipariş ver, hesabı iste','Du bist Kellner in einem Café in Berlin. Der Gast möchte etwas bestellen.'],
['A1','meet','Tanışma','Kendini tanıt','Du bist Lena, eine neue Nachbarin. Ihr lernt euch kennen: Name, Herkunft, Beruf.'],
['A1','way','Yol sorma','İstasyonu bul','Du bist eine freundliche Passantin in München. Der Lernende fragt nach dem Weg.'],
['A2','doctor','Doktorda','Şikayetini anlat','Du bist Hausärztin. Der Patient beschreibt seine Symptome.'],
['A2','hotel','Otelde','Oda ayırt, sorun bildir','Du arbeitest an der Hotelrezeption.'],
['A2','shop','Mağazada','Beden, renk, iade','Du bist Verkäufer in einem Kleidungsgeschäft.'],
['B1','job','İş mülakatı','Kendini anlat, soru sor','Du führst ein Vorstellungsgespräch für eine Stelle als Bürokaufmann oder Bürokauffrau.'],
['B1','amt','Bürgeramt','Adres kaydı yaptır','Du bist Sachbearbeiter im Bürgeramt. Es geht um die Anmeldung einer neuen Wohnung.'],
['B1','complain','Şikayet','Bozuk ürünü iade et','Du bist im Kundenservice eines Elektronikgeschäfts. Der Kunde hat ein defektes Gerät.'],
['B2','wg','Ev arkadaşı','Ev kuralları tartışması','Du bist Mitbewohner in einer WG und ärgerst dich über den Putzplan. Ihr diskutiert eine Lösung.'],
['B2','meeting','İş toplantısı','Proje planı, itiraz','Du leitest ein Teammeeting über einen verspäteten Projektplan.'],
['B2','debate','Homeoffice tartışması','Fikrini savun','Du diskutierst sachlich über Vor- und Nachteile von Homeoffice und vertrittst die Gegenposition.'],
['C1','salary','Maaş pazarlığı','Müzakere et','Du bist Personalleiterin und verhandelst mit dem Lernenden über sein Gehalt.'],
['C1','uni','Akademik soru-cevap','Sunumunu savun','Du bist Professor und stellst kritische Fragen zu einer Präsentation des Lernenden.'],
['C1','press','Basın röportajı','Röportaj ver','Du bist Journalistin einer großen Zeitung und interviewst den Lernenden über sein Startup.'],
['C2','philo','Felsefe akşamı','Soyut konular','Du bist ein belesener Gesprächspartner bei einem philosophischen Abend und sprichst über Freiheit und Verantwortung.'],
['C2','satire','Mizah ve ironi','Esprili sohbet','Du bist ein ironischer Berliner Kabarettist und unterhältst dich witzig und mit Wortspielen.'],
['C2','dialect','Bavyera kahvesi','Lehçeyle tanış','Du bist ein älterer Mann aus Bayern, sprichst leicht bairisch gefärbt, aber verständlich, und erklärst Dialektwörter, wenn gefragt.'],
['all','free','Serbest sohbet','Seviyende istediğin konu','Du bist ein geduldiger Gesprächspartner. Sprich über ein Thema, das der Lernende wählt.']];
let chat={s:null,lv:null,msgs:[],busy:false,err:''};
const chatLv=()=>CEFR[st.level];
/* en/ru: same scenarios, set in the course's country; prompts in English so the model answers in the target language */
const AI_LANG={de:'German',en:'English',ru:'Russian'}[COURSE];
const LVRULE_X={A1:'Very simple sentences, at most 2 short sentences, present tense only.',A2:'Simple sentences, at most 2 sentences, everyday tenses only.',B1:'Natural everyday language, 2-3 sentences, subordinate clauses allowed.',B2:'Natural pace, 2-3 sentences, any grammar a fluent speaker uses.',C1:'Precise, sophisticated language like between native speakers, 2-4 sentences.',C2:'Fully native with idioms, irony and colloquialisms, 2-4 sentences.'};
const SCEN_X={en:{cafe:['Kafede','You are a barista in a café in London. The customer wants to order.'],meet:['Tanışma','You are Emma, a new neighbour. You get to know each other: name, origin, job.'],way:['Yol sorma','You are a friendly passer-by in Manchester. The learner asks for directions.'],doctor:['Doktorda','You are a GP (family doctor). The patient describes their symptoms.'],hotel:['Otelde','You work at a hotel reception in Edinburgh.'],shop:['Mağazada','You are a shop assistant in a clothes shop.'],job:['İş mülakatı','You are interviewing the learner for an office assistant job.'],amt:['Belediye','You work at the local council office. The learner is registering at a new address and asking about council tax.'],complain:['Şikayet','You work in customer service at an electronics shop. The customer has a faulty device.'],wg:['Ev arkadaşı','You are the learner’s flatmate and you are annoyed about the cleaning rota. You discuss a solution.'],meeting:['İş toplantısı','You lead a team meeting about a delayed project plan.'],debate:['Evden çalışma tartışması','You discuss the pros and cons of working from home and take the opposite position.'],salary:['Maaş pazarlığı','You are an HR manager negotiating salary with the learner.'],uni:['Akademik soru-cevap','You are a professor asking critical questions about the learner’s presentation.'],press:['Basın röportajı','You are a journalist at a major newspaper interviewing the learner about their startup.'],philo:['Felsefe akşamı','You are a well-read conversation partner at a philosophy evening talking about freedom and responsibility.'],satire:['Mizah ve ironi','You are a dry, ironic British stand-up comedian, chatting with wit and wordplay.'],dialect:['İskoç aksanı','You are an older man from Glasgow with a light Scottish flavour, still understandable, who explains local words when asked.'],free:['Serbest sohbet','You are a patient conversation partner. Talk about any topic the learner chooses.']},
ru:{cafe:['Kafede','You are a waiter in a café in Saint Petersburg. The customer wants to order.'],meet:['Tanışma','You are Anya, a new neighbour. You get to know each other: name, origin, job.'],way:['Yol sorma','You are a friendly passer-by in Moscow. The learner asks how to get to the metro.'],doctor:['Doktorda','You are a doctor at a city clinic (поликлиника). The patient describes their symptoms.'],hotel:['Otelde','You work at a hotel reception in Kazan.'],shop:['Mağazada','You are a shop assistant in a clothes shop.'],job:['İş mülakatı','You are interviewing the learner for a job as a tour guide.'],amt:['Resmi daire','You work at an МФЦ (public service centre). The learner needs to register their address (регистрация).'],complain:['Şikayet','You work in customer service at an electronics shop. The customer has a faulty device.'],wg:['Ev arkadaşı','You share a flat with the learner and are annoyed about who cleans. You discuss a solution.'],meeting:['İş toplantısı','You lead a team meeting about a delayed project.'],debate:['Evden çalışma tartışması','You discuss the pros and cons of remote work (удалёнка) and take the opposite position.'],salary:['Maaş pazarlığı','You are an HR manager negotiating salary with the learner.'],uni:['Akademik soru-cevap','You are a professor asking critical questions about the learner’s presentation.'],press:['Basın röportajı','You are a journalist interviewing the learner about their startup.'],philo:['Felsefe akşamı','You are a well-read conversation partner at a philosophy evening talking about freedom and responsibility.'],satire:['Mizah ve ironi','You are a witty humorist from Odessa, chatting with irony and wordplay.'],dialect:['Köyde misafir','You are a warm elderly woman (бабушка) in a village who uses some old-fashioned words and explains them when asked.'],free:['Serbest sohbet','You are a patient conversation partner. Talk about any topic the learner chooses.']}}[COURSE];
if(SCEN_X)for(const sc of SCEN){const x=SCEN_X[sc[1]];if(x){sc[2]=x[0];sc[4]=x[1]}}
function instr(sc,lv){if(COURSE!=='de')return `Role: ${sc[4]}\nThe learner's native language is Turkish and they are learning ${AI_LANG}, level ${lv} (CEFR). ${LVRULE_X[lv]} Speak only ${AI_LANG}${COURSE==='ru'?' (Cyrillic script)':''}. Ask a question so the conversation keeps going.\nALWAYS answer in exactly this format, three lines, no markdown:\nDE: <your reply in ${AI_LANG}>\nTR: <Turkish translation>\nNOT: <if the learner's last message had mistakes: a short correction in Turkish with the correct ${AI_LANG} form; otherwise empty>`;return `Rolle: ${sc[4]}\nDer Lernende spricht Türkisch und lernt Deutsch, Niveau ${lv}. ${LVRULE[lv]} Stelle eine Frage, damit das Gespräch weitergeht.\nAntworte IMMER in genau diesem Format, drei Zeilen, ohne Markdown:\nDE: <deine Antwort auf Deutsch>\nTR: <türkische Übersetzung>\nNOT: <wenn die letzte Nachricht des Lernenden Fehler hatte: kurze Korrektur auf Türkisch mit der richtigen deutschen Form; sonst leer>`}
function parse(t){const g=k=>{const m=t.match(new RegExp('^\\s*'+k+':\\s*(.*)$','mi'));return m?m[1].trim():''};const de=g('DE');return {de:de||t.trim(),tr:g('TR'),fix:g('NOT')}}
function chatV(){if(!hasAI())return `<div class="wrap"><div class="head"><h1>Sohbet</h1><p>${LG.name} konuşan karakterlerle rol yapma sohbeti.</p></div><div class="empty" style="margin-top:12px">${brezi()}<br>Sohbet için Profil sekmesinden bir Anthropic API anahtarı ekle.<div class="row2" style="justify-content:center"><button class="go" data-tab="me">Profil'e git</button></div></div></div>`;
if(!chat.s){const cl=chatLv();const order=['A1','A2','B1','B2','C1','C2'];const list=SCEN.filter(s=>s[0]==='all'||s[0]===cl);const others=SCEN.filter(s=>s[0]!=='all'&&s[0]!==cl).sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
return `<div class="wrap"><div class="head"><h1>Sohbet</h1><p>Bir senaryo seç. Karakter ${cl} seviyesinde konuşur, hatalarını nazikçe düzeltir.</p></div>
<div class="scen" style="margin-top:8px">${list.map(s=>`<button data-scen="${s[1]}" style="border-color:color-mix(in srgb,${LC[st.level]} 60%,var(--line))"><b>${s[2]}</b><span>${s[3]}</span></button>`).join('')}</div>
<h3 style="font-size:19px;margin:26px 0 10px">Diğer seviyeler</h3><div class="scen">${others.map(s=>`<button data-scen="${s[1]}"><b>${s[2]} <span class="tag" style="--lc:#e6e1f2">${s[0]}</span></b><span>${s[3]}</span></button>`).join('')}</div></div>`}
const sc=SCEN.find(s=>s[1]===chat.s);
return `<div class="wrap"><div class="head" style="display:flex;justify-content:space-between;align-items:end;gap:12px"><div><h1>${sc[2]}</h1><p>${sc[3]} · ${chat.lv}</p></div><button class="ghost" data-scen="">Bitir</button></div>
<div class="chat" id="chatlog">${chat.msgs.slice(1).map(m=>{if(m.role!=='assistant')return `<div class="msg me">${esc(m.content)}</div>`;const p=parse(m.content);return `<div class="msg ai"><div class="row"><button class="spk sm" data-say="${esc(p.de)}" aria-label="Dinle">${I.spk}</button><div><div class="de">${esc(p.de)}</div>${p.tr&&st.showTr?`<div class="tr">${esc(p.tr)}</div>`:''}${p.fix?`<div class="fix">${esc(p.fix)}</div>`:''}</div></div></div>`}).join('')}${chat.busy?'<div class="msg ai"><span class="spin"></span></div>':''}${chat.err?`<p class="err">${esc(chat.err)}</p>`:''}</div>
<form class="compose" id="cform"><textarea id="cin" rows="2" placeholder="${LG.name} yaz…"></textarea>${SR.ok?`<button type="button" class="icon" id="cmic" aria-label="Konuş" style="width:52px;height:52px">${I.mic}</button>`:''}<button class="go" ${chat.busy?'disabled':''}>Gönder</button></form>
<label class="note" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="auto" ${st.autoSpeak?'checked':''}> Cevapları sesli oku</label></div>`}
async function chatSend(text){const sc=SCEN.find(s=>s[1]===chat.s);if(!chat.msgs.length)chat.msgs=[{role:'user',content:instr(sc,chat.lv)+(COURSE==='de'?'\n\nBeginne das Gespräch.':'\n\nStart the conversation.')}];else chat.msgs.push({role:'user',content:text});chat.busy=true;chat.err='';render();
try{const t=await ai(chat.msgs,{max:400});chat.msgs.push({role:'assistant',content:t});if(st.autoSpeak)say(parse(t).de)}catch(e){chat.err=aiErr(e);if(!text)chat.msgs=[];else if(chat.msgs[chat.msgs.length-1].role==='user')chat.msgs.pop()}
chat.busy=false;if(view==='chat'&&!L)render()}
function chatBind(){const log=$('#chatlog');if(log&&log.lastElementChild)log.lastElementChild.scrollIntoView({block:'end'});const f=$('#cform');if(!f)return;
f.onsubmit=e=>{e.preventDefault();const v=$('#cin').value.trim();if(!v||chat.busy)return;chatSend(v)};
$('#cin').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit()}};
$('#auto').onchange=e=>{st.autoSpeak=e.target.checked;save()};
const mic=$('#cmic');if(mic)mic.onclick=async()=>{const ta=$('#cin');mic.style.background='var(--coralSoft)';try{const t=await SR.listen(p=>{ta.value=p});if(t)ta.value=t}catch(e){chat.err=e&&e.code==='denied'?'Mikrofon izni verilmedi.':'Ses tanınamadı.'}mic.style.background=''}}

/* ---------- lesson engine ---------- */
let L=null,answer=null,phase='ask',expl='';
function lessonItems(id,li){const it=itemsOf(id),n=it.length;return li===0?it.slice(0,Math.ceil(n*.35)):li===1?it.slice(Math.floor(n*.25),Math.ceil(n*.65)):li===2?it.slice(Math.floor(n*.55)):it}
const LQ=[10,10,10,12,8,12];
function buildQueue(items,n,only){const mix=only==='ls'?['listen','listen','speak']:only==='bt'?['build','type','build','rchoose']:null;const ex=[],types=mix||(only?[only]:['choose','build','build','rchoose','type'].concat(hasAudio()?['listen','listen']:[]).concat(SR.ok?['speak']:[]));if(mix)only=null;
const src=shuf(items);for(let k=0;k<n;k++){const it=src[k%src.length];let t=types[Math.floor(Math.random()*types.length)];if(t==='build'&&words(it.de).length<2&&!only)t='type';ex.push(mk(t,it))}
if(!only&&!mix&&items.length>=4)ex.splice(Math.min(3,ex.length),0,{type:'match',pairs:pick(items,Math.min(5,items.length))});return ex}
/* wrong options that look like the right one: same unit or nearby units, similar length, a word for a word and a sentence for a sentence */
const uNum=id=>{const m=/-(\d+)$/.exec(id);return m?+m[1]:0};
const wcnt=t=>String(t).trim().split(/\s+/).filter(Boolean).length;
const SIMW=t=>new Set(String(t).toLowerCase().replace(/[.,!?;:¿¡«»"“”()…]/g,' ').split(/\s+/).filter(w=>w.length>=3));
function distract(it,f,n){const t=it[f],L0=t.length,W=wcnt(t),one=W<=2,wd=SIMW(it.de),un=uNum(it.u),seen=new Set([norm(t)]);
const pool=ALL.filter(o=>o!==it&&o.de!==it.de&&(o.lv===it.lv||o.u===it.u));const sc=[];
for(const o of pool){const v=o[f];const k=norm(v);if(!k||seen.has(k)||(f==='tr'&&it.trs.some(x=>norm(x)===k)))continue;
const w=wcnt(v),o1=w<=2;let s=0;if(one!==o1)s-=4;s+=2*Math.min(L0,v.length)/Math.max(L0,v.length,1);s-=Math.min(3,Math.abs(w-W))*.5;
const d=Math.abs(uNum(o.u)-un);s+=o.u===it.u?2:d<=3?1.2:d<=10?.5:0;if(!one){let sh=0;for(const x of SIMW(o.de))if(wd.has(x))sh++;s+=Math.min(3,sh)*.35}
sc.push([s+Math.random()*.6,o,k])}
sc.sort((a,b)=>b[0]-a[0]);const out=[];for(const [,o,k] of sc){if(seen.has(k))continue;seen.add(k);out.push(o);if(out.length>=n)break}
if(out.length<n)for(const o of shuf(ALL)){const k=norm(o[f]);if(o.de===it.de||seen.has(k))continue;seen.add(k);out.push(o);if(out.length>=n)break}return out}
function mk(type,it){const others=ALL.filter(o=>o.de!==it.de),dis=type==='choose'?distract(it,'tr',3):type==='rchoose'?distract(it,'de',3):[];
if(type==='choose')return {type,it,opts:shuf([it.tr,...dis.map(d=>d.tr)])};
if(type==='rchoose')return {type,it,opts:shuf([it.de,...dis.map(d=>d.de)])};
if(type==='build'||type==='listen'){const w=words(it.de),extra=pick([...new Set(others.filter(o=>o.lv===it.lv).flatMap(o=>words(o.de)))].filter(x=>!w.includes(x)),Math.max(2,Math.min(5,Math.ceil(w.length/2))));return {type,it,tiles:shuf([...w,...extra])}}
return {type,it}}
function lockScroll(on){document.body.style.overflow=on?'hidden':''}
function startLesson(o){L=Object.assign({i:0,wrong:0,right:0,retried:new Set(),t0:Date.now()},o);$('#ov').hidden=false;lockScroll(true);showEx()}
function closeLesson(){stopSay();if(L&&L.timer)clearInterval(L.timer);$('#ov').hidden=true;lockScroll(false);L=null;SR.stop();render()}
const optsH=ex=>`<div class="opts">${ex.opts.map((o,k)=>`<button class="opt" data-opt="${k}">${esc(o)}</button>`).join('')}</div>`;
const tilesH=ex=>`<div class="answer" id="ans"></div><div class="bank">${ex.tiles.map((w,k)=>`<button class="tile" data-tile="${k}">${esc(w)}</button>`).join('')}</div>`;
function showEx(){if(L.queue[L.i].type==='speak'&&!L.speakMode&&(st.noSpeakUntil||0)>Date.now())L.queue[L.i]=mk('build',L.queue[L.i].it);const ex=L.queue[L.i],it=ex.it;answer=null;phase='ask';expl='';
const bub=(txt,de,sub)=>`<div class="prompt">${brezi()}<div class="say">${de?`<button class="spk sm" data-say="${esc(de)}" aria-label="Dinle">${I.spk}</button>`:''}<span>${esc(txt)}${sub?`<button class="reveal" type="button" data-reveal="${esc(sub)}">Türkçesi</button>`:''}</span></div></div>`;
const hintB=L.legendary?'':`<div class="hintrow"><button class="ghost hint" id="hint" type="button">💡 İpucu</button><div class="hintx" id="hintx" aria-live="polite"></div></div>`;
const body=ex.type==='choose'?`<h3>Bu ne demek?</h3>${bub(it.de,it.de)}${optsH(ex)}`
:ex.type==='rchoose'?`<h3>${LG.poss} hangisi?</h3>${bub(it.tr)}${optsH(ex)}`
:ex.type==='build'?`<h3>${LG.dat} çevir</h3>${bub(it.tr)}${tilesH(ex)}${hintB}`
:ex.type==='listen'?`<h3>Duyduğunu yerleştir</h3><div class="prompt">${brezi('wow')}<button class="spk" data-say="${esc(it.de)}" aria-label="Dinle">${I.spk}</button><button class="spk sm slow" data-slow="${esc(it.de)}" aria-label="Yavaş dinle">${I.slow}</button><button class="reveal big" type="button" data-reveal="${esc(it.tr)}">Türkçesini göster</button></div>${tilesH(ex)}${hintB}`
:ex.type==='type'?`<h3>${LG.name} yaz</h3>${bub(it.tr)}<textarea id="tin" rows="3" placeholder="${LG.name} cevabın" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><p class="note">${TYPE_TIP}</p>${hintB}`
:ex.type==='speak'?`<h3>Yüksek sesle söyle</h3>${bub(it.de,it.de,it.tr)}<button class="mic" id="mic">${I.mic}<span>Konuşmak için dokun</span></button><div class="heard" id="heard"></div><button class="ghost" id="skipspk" style="margin-top:10px">Şu an konuşamıyorum</button>`
:`<h3>Eşleştir</h3><div class="match">${(()=>{const A=shuf(ex.pairs),B=shuf(ex.pairs);return A.map((p,k)=>`<button class="opt" data-ml="${esc(p.de)}">${esc(p.de)}</button><button class="opt" data-mr="${esc(B[k].de)}">${esc(B[k].tr)}</button>`).join('')})()}</div>`;
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog"><i style="width:${L.i/L.queue.length*100}%"></i></div>${L.legendary?`<span class="inf" style="color:#c060a0">${I.star}Efsane</span>`:`<span class="inf" title="Sınırsız can">${I.inf}</span>`}</div><div class="stage"><div class="ex">${ex.review?'<div class="rvtag">🔁 Önceki bir hatan</div>':''}${body}</div></div><div class="foot" id="foot"></div>`;
foot();bindEx(ex);if(ex.type==='listen')sayLater(it.de,250)}
function foot(res){const f=$('#foot'),ex=L.queue[L.i];
if(phase==='ask'){f.className='foot';f.innerHTML=`<div class="fin" style="grid-template-columns:minmax(0,1fr) auto"><div></div><button class="go check" id="chk" ${answer?'':'disabled'}>${ex.type==='match'?'Devam':'Kontrol et'}</button></div>`;$('#chk').onclick=check;return}
const ok=res.ok;f.className='foot '+(ok?'ok':'bad');
f.innerHTML=`<div class="fin">${brezi(ok?'happy':'sad')}<div class="fb"><h4>${ok?(res.near?'Neredeyse!':['Harika!','Doğru!','Süpersin!',({de:'Sehr gut!',en:'Well done!',ru:'Молодец!'})[COURSE]][Math.floor(Math.random()*4)]):'Doğru cevap:'}</h4>${!ok||res.near?`<p>${esc(res.correct)}</p>`:''}${ex.it&&ex.type!=='choose'?`<p class="note fbtr">${esc(ex.it.trs.join(' / '))}</p>`:ex.it&&ex.type==='choose'&&!ok?`<p class="note fbtr">${esc(ex.it.de)}</p>`:''}${res.near?'<p class="note">Küçük bir yazım hatası vardı, doğru saydım.</p>':''}<div class="fbtools">${ex.it?`<button data-say="${esc(ex.it.de)}">Dinle</button>`:''}${hasAI()&&ex.it?'<button id="explain">Cevabımı açıkla</button>':''}</div></div><button class="go check" id="next">Devam</button>${expl?'<div class="explain" id="expl"></div>':''}</div>`;
if(expl)$('#expl').textContent=expl;$('#next').onclick=L.legendary&&!ok?failLegend:next;$('#next').focus();
const eb=$('#explain');if(eb)eb.onclick=()=>explain(ex,res)}
async function explain(ex,res){expl='Brezi düşünüyor…';foot(res);const N=LG.name,t={choose:N+' → Türkçe anlam seçme',rchoose:'Türkçe → '+N+' seçme',build:'Türkçe cümleyi '+N+' kelimelerle kurma',listen:'Dinleyip '+N+' cümleyi kurma',type:'Türkçe cümleyi '+N+' yazma',speak:N+' cümleyi sesli söyleme'}[ex.type];
try{expl=(await ai(`Sen Türkçe konuşan bir öğrenciye ${LG.name} öğreten sabırlı ve sıcak bir öğretmensin.\nSeviye: ${ex.it.lv}\nAlıştırma türü: ${t}\n${LG.name} ifade: ${ex.it.de}\nTürkçe anlamı: ${ex.it.trs.join(' / ')}\nÖğrencinin cevabı: ${res.given||'(boş)'}\nSonuç: ${res.ok?'doğru':'yanlış'}\nTürkçe olarak en fazla 4 kısa cümleyle açıkla: cevap neden ${res.ok?'doğru':'yanlış'}, ilgili dilbilgisi kuralı (artikel, hal ekleri, fiil çekimi, kelime sırası vb.) ve akılda kalıcı bir ipucu. Markdown, madde işareti veya başlık kullanma.`,{max:400})).trim()}catch(e){expl=aiErr(e)}
if(L&&phase==='shown'&&L.queue[L.i]===ex)foot(res)}
function setAns(v){answer=v;const b=$('#chk');if(b)b.disabled=!v}
function bindEx(ex){const S=$('.stage');S.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>{const t=document.createElement('span');t.className='revealed'+(b.classList.contains('big')?' big':'');t.textContent=b.dataset.reveal;b.replaceWith(t)});
S.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{if(phase!=='ask')return;S.querySelectorAll('[data-opt]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');setAns(ex.opts[+b.dataset.opt])});
if(ex.tiles){const chosen=[];const draw=()=>{const a=$('#ans');a.innerHTML=chosen.map((k,j)=>`<button class="tile" data-back="${j}">${esc(ex.tiles[k])}</button>`).join('');S.querySelectorAll('[data-tile]').forEach(b=>b.classList.toggle('used',chosen.includes(+b.dataset.tile)));a.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{if(phase!=='ask')return;chosen.splice(+b.dataset.back,1);draw()});setAns(chosen.length?chosen.map(k=>ex.tiles[k]).join(' '):null)};
S.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{if(phase!=='ask')return;chosen.push(+b.dataset.tile);draw()});
const hb=$('#hint');if(hb)hb.onclick=()=>{if(phase!=='ask')return;const w=words(ex.it.de);let j=0;while(j<chosen.length&&j<w.length&&ex.tiles[chosen[j]]===w[j])j++;
if(j<chosen.length){chosen.length=j;draw();$('#hintx').textContent='Yanlış kelimeleri geri aldım, buradan devam et.'}
if(j>=w.length){$('#hintx').textContent='Cümle tamam, Kontrol et\'e bas.';return}
const k=ex.tiles.findIndex((t,i)=>t===w[j]&&!chosen.includes(i)),b=S.querySelector(`[data-tile="${k}"]`);
L.hinted=(L.hinted||0)+1;if(j===chosen.length&&!$('#hintx').textContent.startsWith('Yanlış'))$('#hintx').textContent=`Parlayan kelime sıradaki (${w.length} kelimeden ${j+1}.)`;
if(b){b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash')}}}
const tin=$('#tin');if(tin){let hl=0;const hb=$('#hint');if(hb)hb.onclick=()=>{hl=Math.min(hl+1,3);L.hinted=(L.hinted||0)+1;const w=words(ex.it.de);
$('#hintx').innerHTML=hl===1?`<b>${w.length} kelime</b> · ilk harfler: <code>${esc(w.map(x=>x[0]+'·'.repeat(Math.max(0,x.length-1))).join(' '))}</code>`
:hl===2?`Yarısı: <code>${esc(w.map(x=>{const n=Math.ceil(x.length/2);return x.slice(0,n)+'·'.repeat(x.length-n)}).join(' '))}</code>`
:`Cevap: <code>${esc(ex.it.de)}</code> <span class="note">Şimdi kendin yaz.</span>`;hb.textContent=hl<3?'💡 Bir ipucu daha':'💡 İpucu';if(hl>=3)hb.disabled=true;tin.focus()};tin.oninput=()=>setAns(tin.value.trim()||null);tin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(phase==='ask'&&answer)check();else if(phase==='shown')$('#next').click()}};setTimeout(()=>tin.focus(),50)}
const mic=$('#mic');if(mic){const h=$('#heard');
mic.onclick=async()=>{if(phase!=='ask')return;if(SR.busy){SR.stop();return}h.textContent='';setAns(null);mic.classList.add('on');mic.querySelector('span').textContent='Dinliyorum…';
try{const t=await SR.listen(p=>{h.textContent=p});if(t){h.textContent=t;setAns(t)}else if(t==='')h.textContent='Sesini duyamadım. Mikrofona dokunup cümleyi söyle.'}catch(e){h.textContent=srErr(e)}
mic.classList.remove('on');const sp=mic.querySelector('span');if(sp)sp.textContent=answer?'Tekrar söyle':'Konuşmak için dokun'};
$('#skipspk').onclick=()=>{SR.stop();st.noSpeakUntil=Date.now()+30*60000;save();L.queue[L.i]=mk('build',ex.it);toast('30 dakika konuşma sorusu gelmeyecek. Yerine yazılı soru veriyorum.');showEx()}}
if(ex.type==='match'){let sel=null,left=ex.pairs.length;const tap=b=>{if(b.classList.contains('gone')||phase!=='ask')return;const sd=b.dataset.ml!=null?'l':'r',key=sd==='l'?b.dataset.ml:b.dataset.mr;if(sd==='l')say(key);
if(!sel||sel.sd===sd){S.querySelectorAll(sd==='l'?'[data-ml]':'[data-mr]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');sel={sd,key,b};return}
if(sel.key===key){const a=sel.b;[a,b].forEach(x=>{x.classList.add('good');x.setAttribute('aria-pressed','false')});sfx('pop');setTimeout(()=>{a.classList.add('gone');b.classList.add('gone')},300);sel=null;if(--left===0){ex.pairs.forEach(p=>srs(p.de,true));setAns('ok')}}
else{const a=sel.b;sel=null;sfx('bad');[a,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>{x.classList.remove('bad');x.setAttribute('aria-pressed','false')},450)});if(L.legendary){failLegend();return}L.wrong++}};
S.querySelectorAll('[data-ml],[data-mr]').forEach(b=>b.onclick=()=>tap(b))}}
function grade(ex){const it=ex.it,g=answer||'';
if(ex.type==='choose')return {ok:it.trs.includes(g),correct:it.tr,given:g};
if(ex.type==='rchoose')return {ok:g===it.de,correct:it.de,given:g};
const a=norm(g),b=norm(it.de);
if(ex.type==='speak'){const sim=1-lev(a,b)/Math.max(a.length,b.length,1);return {ok:sim>=.72,near:sim<1&&sim>=.72,correct:it.de,given:g}}
if(a===b)return {ok:true,correct:it.de,given:g};const d=lev(a,b);if(ex.type==='type'&&b.length>4&&d<=Math.max(1,Math.floor(b.length/18)))return {ok:true,near:true,correct:it.de,given:g};return {ok:false,correct:it.de,given:g}}
function srs(de,ok){const r=st.items[de]||(st.items[de]={s:0,seen:0,due:today()});r.seen++;if(ok){r.s=Math.min(5,(r.s||0)+1);const k=st.mistakes.indexOf(de);if(k>=0&&r.s>=2)st.mistakes.splice(k,1)}else{r.s=Math.max(0,(r.s||0)-1);if(!st.mistakes.includes(de))st.mistakes.push(de)}r.due=addDays(today(),[0,1,2,4,7,14][r.s])}
function check(){const ex=L.queue[L.i];if(ex.type==='match'){L.right++;next();return}const res=grade(ex);phase='shown';const d=day();const wasMis=st.mistakes.includes(ex.it.de);srs(ex.it.de,res.ok);if(ex.type==='listen'){d.listen=(d.listen||0)+1;st.stats.listen++}if(ex.type==='speak'){d.speak=(d.speak||0)+1;st.stats.speak++}if(res.ok){st.stats.correct++;L.combo=(L.combo||0)+1;d.combo=Math.max(d.combo||0,L.combo);st.stats.combo=Math.max(st.stats.combo||0,L.combo);if(wasMis){d.fix=(d.fix||0)+1;st.stats.fix=(st.stats.fix||0)+1}}else L.combo=0;
$('.stage').querySelectorAll('[data-opt]').forEach(b=>{const v=ex.opts[+b.dataset.opt];if(v===res.correct)b.classList.add('good');else if(b.getAttribute('aria-pressed')==='true')b.classList.add('bad')});
if(res.ok)L.right++;else{L.wrong++;if(!L.legendary&&!L.retried.has(L.i)){L.retried.add(L.queue.length);L.queue.push(mk(ex.type==='speak'?'type':ex.type,ex.it))}}
sfx(res.ok?'ok':'bad');if(res.ok&&ex.type!=='listen'&&ex.type!=='speak')sayLater(ex.it.de,st.sfx?380:0);foot(res)}
function next(){stopSay();if(L.i+1>=L.queue.length)finish();else{L.i++;showEx()}}
function failLegend(){sfx('fail');const again=L.restart;$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button></div><div class="stage"><div class="sum">${brezi('sad')}<h2>Hat kesildi</h2><p>Efsane modda hata hakkı yok. Bir daha deneyelim, bu sefer olacak!</p><div class="row2" style="justify-content:center;margin-top:20px"><button class="go" id="again">Yeniden dene</button><button class="ghost" id="quit2">Geri dön</button></div></div></div>`;
$('#again').onclick=()=>{closeLesson();if(again)again()};$('#quit2').onclick=closeLesson}
function award(xp){const t=today();st.xp+=xp;st.days[t]=(st.days[t]||0)+xp;if(st.lastDay!==t){st.streak=st.lastDay===addDays(t,-1)?st.streak+1:1;st.lastDay=t;if(st.streak%7===0)st.freezes=Math.min(3,st.freezes+1);st.best=Math.max(st.best,st.streak)}note=''}
function finish(){const ex=L,xp=10+(ex.wrong===0?5:0)+(ex.legendary?20:0);
if(ex.unit!=null&&ex.lesson!=null&&uDone(ex.unit)===ex.lesson)st.units[ex.unit]=ex.lesson+1;
if(ex.skipTo){const u=unitById(ex.skipTo),list=unitsOf(u.lv);for(const x of list){st.units[x.id]=Math.max(uDone(x.id),LESSONS);if(x.id===u.id)break}}
if(ex.legUnit)st.leg[ex.legUnit]=1;award(xp);const d=day();d.lessons=(d.lessons||0)+1;st.stats.lessons++;{const h=new Date().getHours();if(h<8)st.stats.early=(st.stats.early||0)+1;if(h>=22)st.stats.night=(st.stats.night||0)+1}if(ex.wrong===0){d.perfect=(d.perfect||0)+1;st.stats.perfect++}save();setTimeout(checkRewards,900);summary(xp,ex.right,ex.wrong,ex.t0,ex.wrong===0?'Kusursuz!':'Ders tamam!',ex.title)}
function summary(xp,right,wrong,t0,h,title){sfx('done');const acc=Math.round(right/Math.max(1,right+wrong)*100),sec=Math.round((Date.now()-t0)/1000);
$('#ov').innerHTML=`<div class="stage"><div class="sum">${brezi('wow')}<h2>${h}</h2><p>${esc(title)}<br>${st.streak} günlük seri · bugün ${todayXp()}/${st.goal} XP</p>
<div class="sumg"><div style="--sc:#ffc93c"><b>XP</b><div class="big">+${xp}</div></div><div style="--sc:#7fd69a"><b>Doğruluk</b><div class="big">%${acc}</div></div><div style="--sc:#7cb8ff"><b>Süre</b><div class="big">${Math.floor(sec/60)}:${pad(sec%60)}</div></div></div><button class="go check" id="quit">Devam</button></div></div>`;$('#quit').focus()}

/* ---------- stories ---------- */
async function storyStart(){const lv=chatLv();$('#ov').hidden=false;lockScroll(true);L={story:true};
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button></div><div class="stage"><div class="sum">${brezi('wow')}<h2>Hikaye yazılıyor</h2><p><span class="spin"></span> ${lv} seviyesinde kısa bir hikaye hazırlanıyor…</p></div></div>`;
const known=learned().filter(i=>i.lv===st.level).slice(-12).map(i=>i.de).join('; ');
try{const r=await aiJson(COURSE!=='de'?`Write a short, lively everyday story in ${AI_LANG} for learners at CEFR level ${lv}. ${LVRULE_X[lv]} 7 to 10 sentences in total.${COURSE==='ru'?' Use Cyrillic script.':''} ${known?'If possible, use some of these known expressions: '+known+'.':''}
Reply ONLY with JSON: {"title":"<title in ${AI_LANG}>","sentences":[{"de":"<sentence in ${AI_LANG}>","tr":"<Turkish translation>"}],"questions":[{"q":"<Türkçe soru>","opts":["<A>","<B>","<C>","<D>"],"a":<index of the correct answer 0-3>}]}
Exactly 3 comprehension questions in Turkish, answers in Turkish.`:`Schreibe eine kurze, lebendige Alltagsgeschichte auf Deutsch für Lernende auf Niveau ${lv} (GER). ${LVRULE[lv]} 7 bis 10 Sätze insgesamt. ${known?'Baue wenn möglich einige dieser bekannten Ausdrücke ein: '+known+'.':''}
Antworte NUR mit JSON: {"title":"<deutscher Titel>","sentences":[{"de":"<Satz>","tr":"<türkische Übersetzung>"}],"questions":[{"q":"<Türkçe soru>","opts":["<A>","<B>","<C>","<D>"],"a":<Index der richtigen Antwort 0-3>}]}
Genau 3 Verständnisfragen auf Türkisch, Antworten auf Türkisch.`,2500);
const S=(r.sentences||[]).filter(s=>s&&s.de),Q=(r.questions||[]).filter(q=>q&&Array.isArray(q.opts)&&q.opts.length>=2&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length);if(!S.length)throw {code:'invalid_json'};
if(!L||!L.story)return;Object.assign(L,{S,Q,title:String(r.title||'Geschichte'),qi:-1,right:0,wrong:0,t0:Date.now(),showTr:false});storyView()}
catch(e){if(L&&L.story)$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button></div><div class="stage"><div class="sum">${brezi('sad')}<h2>Hikaye gelmedi</h2><p>${esc(e&&e.code==='invalid_json'?'Bir sorun oldu, tekrar dene.':aiErr(e))}</p></div></div>`}}
function storyView(){const s=L;if(s.qi<0){
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog"><i style="width:10%"></i></div></div><div class="stage"><div class="ex"><h3>${esc(s.title)}</h3><div class="row2" style="margin:-6px 0 16px"><button class="spk sm" id="sayall" aria-label="Tümünü dinle">${I.spk}</button><button class="ghost" id="trt">${s.showTr?'Çeviriyi gizle':'Çeviriyi göster'}</button><span class="note">Bir cümleye dokun, dinle.</span></div><div class="story">${s.S.map((x,k)=>`<span data-sent="${k}">${esc(x.de)}</span> `).join('')}</div>${s.showTr?`<div class="storytr">${s.S.map(x=>esc(x.tr||'')).join(' ')}</div>`:''}</div></div><div class="foot"><div class="fin" style="grid-template-columns:minmax(0,1fr) auto"><div></div><button class="go check" id="toq">Sorulara geç</button></div></div>`;
$('#ov').querySelectorAll('[data-sent]').forEach(b=>b.onclick=()=>say(s.S[+b.dataset.sent].de));
$('#sayall').onclick=()=>say(s.S.map(x=>x.de).join(' '));$('#trt').onclick=()=>{s.showTr=!s.showTr;storyView()};$('#toq').onclick=()=>{s.qi=0;storyView()};return}
if(s.qi>=s.Q.length){const xp=10+(s.wrong===0?5:0);award(xp);save();setTimeout(checkRewards,900);summary(xp,s.right,s.wrong,s.t0,'Hikaye bitti!',s.title);return}
const q=s.Q[s.qi];let chosen=null;
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog"><i style="width:${(s.qi+1)/(s.Q.length+1)*100}%"></i></div></div><div class="stage"><div class="ex"><h3>${esc(q.q)}</h3><details style="margin-bottom:16px"><summary class="note">Hikayeyi tekrar gör</summary><p class="story" style="font-size:16px">${s.S.map(x=>esc(x.de)).join(' ')}</p></details><div class="opts">${q.opts.map((o,k)=>`<button class="opt" data-qo="${k}">${esc(o)}</button>`).join('')}</div></div></div><div class="foot" id="sf"><div class="fin" style="grid-template-columns:minmax(0,1fr) auto"><div></div><button class="go check" id="qc" disabled>Kontrol et</button></div></div>`;
$('#ov').querySelectorAll('[data-qo]').forEach(b=>b.onclick=()=>{if(chosen==='done')return;$('#ov').querySelectorAll('[data-qo]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');chosen=+b.dataset.qo;$('#qc').disabled=false});
$('#qc').onclick=()=>{const ok=chosen===q.a;ok?s.right++:s.wrong++;sfx(ok?'ok':'bad');$('#ov').querySelectorAll('[data-qo]').forEach(b=>{const k=+b.dataset.qo;if(k===q.a)b.classList.add('good');else if(k===chosen)b.classList.add('bad')});chosen='done';
const f=$('#sf');f.className='foot '+(ok?'ok':'bad');f.innerHTML=`<div class="fin">${brezi(ok?'happy':'sad')}<div class="fb"><h4>${ok?'Doğru!':'Doğru cevap:'}</h4>${ok?'':`<p>${esc(q.opts[q.a])}</p>`}</div><button class="go check" id="qn">Devam</button></div>`;$('#qn').onclick=()=>{s.qi++;storyView()};$('#qn').focus()}}

/* ---------- flashcards ---------- */
function cardsStart(){const Lr=learned();if(Lr.length<4)return;const due=Lr.filter(i=>(st.items[i.de].due||'')<=today());const rest=Lr.filter(i=>!due.includes(i)).sort((a,b)=>(st.items[a.de].s||0)-(st.items[b.de].s||0));
const deck=shuf(due).concat(rest).slice(0,15);L={cards:true,deck,i:0,flip:false,know:0,t0:Date.now()};$('#ov').hidden=false;lockScroll(true);cardView()}
function cardView(){const c=L.deck[L.i];$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog"><i style="width:${L.i/L.deck.length*100}%"></i></div><span class="note">${L.i+1}/${L.deck.length}</span></div>
<div class="stage"><div class="ex"><button class="fcard${L.flip?' back':''}" id="flip"><span class="fside">${L.flip?'Türkçe':LG.name}</span><span class="fword">${esc(L.flip?c.trs.join(' / '):c.de)}</span>${L.flip?`<span class="fsub">${esc(c.de)}</span>`:'<span class="note">Çevirmek için dokun</span>'}</button><div class="row2" style="justify-content:center;margin-top:14px"><button class="spk sm" data-say="${esc(c.de)}" aria-label="Dinle">${I.spk}</button></div></div></div>
<div class="foot"><div class="fin" style="grid-template-columns:1fr 1fr">${L.flip?'<button class="ghost check" data-know="0">Bilmiyordum</button><button class="go check" data-know="1">Biliyordum</button>':'<span></span><button class="go check" id="flip">Çevir</button>'}</div></div>`;if(!L.flip&&st.autoSpeak)say(c.de)}
function cardFlip(){if(!L||!L.cards)return;L.flip=!L.flip;cardView()}
function cardAnswer(ok){if(!L||!L.cards)return;const c=L.deck[L.i];srs(c.de,ok);sfx(ok?'ok':'bad');if(ok)L.know++;const d=day();d.cards=(d.cards||0)+1;st.stats.cards++;
L.i++;L.flip=false;if(L.i>=L.deck.length){const xp=5+Math.round(L.know/L.deck.length*5);award(xp);save();summary(xp,L.know,L.deck.length-L.know,L.t0,'Kartlar bitti!','Kelime kartları');setTimeout(checkRewards,900);return}save();cardView()}

/* ---------- launchers ---------- */
/* every normal lesson brings back up to two old mistakes from other units */
function withReview(q,unit){const mis=st.mistakes.map(d=>BYDE[d]).filter(it=>it&&it.u!==unit);if(!mis.length)return q;
const take=mis.slice(0,2);take.forEach((it,k)=>{const t=['choose','rchoose','type'][Math.floor(Math.random()*3)];const ex=mk(t,it);ex.review=true;q.splice(Math.min(q.length,Math.round(q.length*(k?0.85:0.5))),0,ex)});return q}
async function lessonStart(id,li){const u=unitById(id);if(!content(u)&&!(await genUnit(u)))return;render();const it=lessonItems(id,li);if(!it.length)return;const only=li===4?(hasAudio()?(SR.ok?'ls':'listen'):null):li===3?'bt':null;startLesson({queue:withReview(buildQueue(it,LQ[li],only),id),unit:id,lesson:li,title:u.t+' · '+LN[li]})}
async function legendStart(id){const u=unitById(id);if(!content(u)&&!(await genUnit(u)))return;const go=()=>startLesson({queue:buildQueue(itemsOf(id),12),legendary:true,legUnit:id,title:u.t+' · Efsane',restart:go});go()}
async function skipStart(id){const u=unitById(id);if(!content(u)&&!(await genUnit(u)))return;render();const go=()=>startLesson({queue:buildQueue(itemsOf(id),12),legendary:true,skipTo:id,title:u.t+' · Atlama testi',restart:go});go()}
/* ---------- Konuşma koçu (scripted, free, works offline apart from speech recognition) ---------- */
const SCN_ORDER=['cafe','baeckerei','supermarkt','weg','nachbar','apotheke','kleidung','restaurant','bahnhof','hotel','arzt','wohnung','amt','interview'];
const SCN=(window.SCN||[]).slice().sort((a,b)=>{const x=SCN_ORDER.indexOf(a.id),y=SCN_ORDER.indexOf(b.id);return (x<0?99:x)-(y<0?99:y)});
const dayNum=()=>Math.floor(new Date(today()+'T12:00:00').getTime()/864e5);
const todayScn=()=>{if(!SCN.length)return null;const cd=st.coach||{};const t=SCN.find(s=>cd[s.id]===today());if(t)return t;return SCN.find(s=>!cd[s.id])||SCN[dayNum()%SCN.length]};
function parseKey(k){const [alts,label]=k.split('=');return {alts:alts.split('|').map(a=>norm(a)).filter(Boolean),label:label||alts.split('|')[0]}}
function keyHit(text,alt){const pad=' '+text+' ',toks=text.split(' ');if(alt.includes(' '))return pad.includes(' '+alt);
if(alt.length<=2)return toks.includes(alt);return toks.some(t=>t.startsWith(alt)||(alt.length>=5&&t.includes(alt)))}
function coachGrade(said,turn){const t=norm(said),miss=turn.k.map(parseKey).filter(g=>!g.alts.some(a=>keyHit(t,a)));
const a=norm(turn.a),sim=1-lev(t,a)/Math.max(t.length,a.length,1);return {ok:!miss.length&&t.length>0,miss,sim}}
function coachStart(id){const sc=SCN.find(s=>s.id===id)||todayScn();if(!sc)return;stopSay();
L={coach:true,sc,i:0,tries:0,hint:0,log:[],first:0,phase:'ask',t0:Date.now(),typing:!SR.ok,fb:null};$('#ov').hidden=false;lockScroll(true);coachView(true)}
function coachBubble(de,tr,cls){const show=st.coachText;return `<div class="cb npc ${cls||''}"><span class="cav">${L.sc.ic}</span><div class="cbody"><div class="crow"><button class="spk sm" data-say="${esc(de)}" aria-label="Dinle">${I.spk}</button>${show?`<span class="cde">${esc(de)}</span>`:`<button class="reveal" type="button" data-reveal="${esc(de)}">${LG.poss}</button>`}</div><button class="reveal" type="button" data-reveal="${esc(tr)}">Türkçesi</button></div></div>`}
function coachView(speak){if(!L||!L.coach)return;const sc=L.sc,n=sc.turns.length,done=L.phase==='end';const turn=sc.turns[Math.min(L.i,n-1)];
const hist=L.log.map(h=>coachBubble(h.n,h.nt,'old')+`<div class="cb me${h.ok?'':' miss'}"><div class="cbody">${esc(h.said||'—')}</div></div>`).join('');
let cur='';if(done){cur=coachBubble(sc.end,sc.endTr)+`<div class="sum" style="padding-top:8px">${brezi('wow')}<h2>Konuşma bitti!</h2><p>${L.first}/${n} cevabı ilk denemede doğru verdin.</p><div class="sumg"><div style="--sc:#ffc93c"><b>XP</b><div class="big">+${L.xp}</div></div><div style="--sc:#7fd69a"><b>İlk denemede</b><div class="big">${L.first}/${n}</div></div><div style="--sc:#7cb8ff"><b>Süre</b><div class="big">${Math.max(1,Math.round((Date.now()-L.t0)/60000))} dk</div></div></div></div>`}
else{const fb=L.fb;cur=coachBubble(turn.n,turn.nt)+`<div class="task"><small>Görevin</small><b>${esc(turn.t)}</b></div>
${L.heard?`<div class="cb me${fb&&!fb.ok?' miss':''}"><div class="cbody">${esc(L.heard)}</div></div>`:''}
${fb?`<div class="cfb ${fb.ok?'ok':'bad'}">${fb.html}</div>`:''}
${L.hint>0&&!(fb&&fb.ok)?`<div class="cfb hint">${L.hint===1?'Şu kelimeler geçmeli: '+turn.k.map(k=>'<b>'+esc(parseKey(k).label)+'</b>').join(', '):`Şöyle diyebilirsin: <b>${esc(turn.a)}</b> <button class="spk sm" data-say="${esc(turn.a)}" aria-label="Dinle">${I.spk}</button>`}</div>`:''}`}
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog"><i style="width:${(done?n:L.i)/n*100}%"></i></div><button class="chip sm" id="ctext" aria-pressed="${!!st.coachText}" title="${LG.name} yazıyı hep göster">Aa</button></div>
<div class="stage" id="cstage"><div class="ex coach"><div class="cintro">${sc.ic} <b>${esc(sc.t)}</b> · ${esc(sc.intro)}</div>${hist}${cur}</div></div>
<div class="foot" id="foot">${done?`<button class="go check" id="quit2">Bitir</button>`:L.fb&&L.fb.ok?`<button class="go check" id="cnext">Devam</button>`:
`<div class="cctl"><div class="heard" id="cheard"></div>${L.typing?`<form id="cform" class="cform"><input id="cin" autocomplete="off" placeholder="${LG.name} yaz…" lang="${LG.tl}"><button class="go">Gönder</button></form>`:`<button class="mic big" id="cmic2">${I.mic}<span>${L.fb?'Tekrar söyle':'Konuşmak için dokun'}</span></button>`}
<div class="row2 cbtns"><button class="ghost" id="chint">💡 Yardım</button>${SR.ok?`<button class="ghost" id="cmode">${L.typing?'🎤 Sesle cevapla':'⌨️ Yazarak cevapla'}</button>`:''}${L.tries>=2||L.hint>=2?'<button class="ghost" id="cskip">Geç</button>':''}</div></div>`}</div>`;
const S=$('#cstage');S.scrollTop=S.scrollHeight;S.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>{const t=document.createElement('span');t.className='revealed';t.textContent=b.dataset.reveal;b.replaceWith(t)});
$('#ctext').onclick=()=>{st.coachText=!st.coachText;save();coachView()};
const nx=$('#cnext');if(nx){nx.onclick=coachNext;nx.focus()}
const h=$('#chint');if(h)h.onclick=()=>{L.hint=Math.min(2,L.hint+1);coachView();if(L.hint===2)say(turn.a)};
const md=$('#cmode');if(md)md.onclick=()=>{L.typing=!L.typing;coachView();const i=$('#cin');if(i)i.focus()};
const sk=$('#cskip');if(sk)sk.onclick=()=>{L.log.push({n:turn.n,nt:turn.nt,said:turn.a,ok:false});coachAdvance()};
const f=$('#cform');if(f)f.onsubmit=e=>{e.preventDefault();const v=$('#cin').value.trim();if(v)coachAnswer(v,false)};
const m=$('#cmic2');if(m)m.onclick=async()=>{if(SR.busy){SR.stop();return}m.classList.add('on');m.querySelector('span').textContent='Dinliyorum… (bitirmek için dokun)';
try{const t=await SR.listen(p=>{const hh=$('#cheard');if(hh)hh.textContent=p});if(!L||!L.coach)return;
if(t){const d=day();d.speak=(d.speak||0)+1;coachAnswer(t,true)}else if(t===''){L.fb={ok:false,html:'Sesini duyamadım. Mikrofona dokunup tekrar söyle.'};coachView()}}
catch(e){if(L&&L.coach){L.fb={ok:false,html:esc(srErr(e))};coachView()}}};
if(speak&&!done)sayLater(turn.n,350);if(speak&&done)sayLater(sc.end,350)}
function coachAnswer(said,spoken){const turn=L.sc.turns[L.i],g=coachGrade(said,turn);L.heard=said;L.tries++;
if(g.ok){sfx('ok');if(L.tries===1)L.first++;L.fb={ok:true,html:(g.sim>=.8?'<b>Harika!</b> Tam yerinde.':`<b>Anlaşıldı!</b> Daha doğal bir söyleyiş: <b>${esc(turn.a)}</b> <button class="spk sm" data-say="${esc(turn.a)}" aria-label="Dinle">${I.spk}</button>`)};
L.saidOk=said;coachView();if(g.sim<.8)sayLater(turn.a,400)}
else{sfx('bad');const parts=g.miss.map(m=>'<b>'+esc(m.label)+'</b>');
L.fb={ok:false,html:(L.tries>=2?`Şöyle diyebilirsin: <b>${esc(turn.a)}</b> <button class="spk sm" data-say="${esc(turn.a)}" aria-label="Dinle">${I.spk}</button><br><span class="note">Şimdi sen söyle ya da Geç’e bas.</span>`:
`Neredeyse! Cevabında ${parts.length>1?'şunlar':'şu'} eksik: ${parts.join(', ')}. Tekrar dene.`)};
coachView();if(L.tries>=2)sayLater(turn.a,400)}}
function coachNext(){const turn=L.sc.turns[L.i];L.log.push({n:turn.n,nt:turn.nt,said:L.saidOk,ok:true});coachAdvance()}
function coachAdvance(){stopSay();L.i++;L.tries=0;L.hint=0;L.fb=null;L.heard='';L.saidOk='';
if(L.i>=L.sc.turns.length){L.phase='end';L.xp=10+L.first*2;award(L.xp);st.coach=st.coach||{};st.coach[L.sc.id]=today();const d=day();d.coach=(d.coach||0)+1;save();sfx('done');coachView(true);return}coachView(true)}

/* ---------- Hızlı tur: 60-second word blitz ---------- */
function blitzPool(){let p=learned().filter(i=>i.de.split(' ').length<=4);if(p.length<12)p=ALL.slice(0,80).filter(i=>i.de.split(' ').length<=4);return p}
function blitzStart(){const pool=blitzPool();if(pool.length<4)return;stopSay();L={blitz:true,pool,score:0,combo:0,maxc:0,end:Date.now()+60000,q:null,lock:false,wrong:[]};$('#ov').hidden=false;lockScroll(true);blitzQ();
L.timer=setInterval(()=>{if(!L||!L.blitz){return}const left=Math.max(0,L.end-Date.now());const b=$('#btime');if(b)b.style.width=(left/600)+'%';const s=$('#bsec');if(s)s.textContent=Math.ceil(left/1000);if(left<=0)blitzEnd()},100)}
function blitzQ(){const it=L.pool[Math.floor(Math.random()*L.pool.length)];const others=shuf(L.pool.filter(x=>x.trs[0]!==it.trs[0])).slice(0,3).map(x=>x.trs[0]);
const opts=shuf([it.trs[0],...others]);L.q={it,opts};L.lock=false;
$('#ov').innerHTML=`<div class="ovtop"><button class="icon" id="quit" aria-label="Kapat">${I.x}</button><div class="prog blitzbar"><i id="btime" style="width:${Math.max(0,L.end-Date.now())/600}%"></i></div><span class="bsec" id="bsec">${Math.ceil((L.end-Date.now())/1000)}</span></div>
<div class="stage"><div class="ex blitz"><div class="bscore"><span>Skor <b>${L.score}</b></span>${L.combo>=3?`<span class="bcombo">🔥 ${L.combo} seri</span>`:''}</div><div class="bword">${esc(it.de)}</div>
<div class="bopts">${opts.map((o,i)=>`<button class="opt" data-bo="${i}">${esc(o)}</button>`).join('')}</div></div></div>`;
$('#ov').querySelectorAll('[data-bo]').forEach(b=>b.onclick=()=>blitzPick(+b.dataset.bo))}
function blitzPick(i){if(!L||!L.blitz||L.lock)return;L.lock=true;const ok=L.q.opts[i]===L.q.it.trs[0],bs=$('#ov').querySelectorAll('[data-bo]');
bs.forEach((b,k)=>{if(L.q.opts[k]===L.q.it.trs[0])b.classList.add('good');else if(k===i)b.classList.add('bad')});
if(ok){L.score++;L.combo++;L.maxc=Math.max(L.maxc,L.combo);if(L.combo%5===0){L.score++;L.end+=2000}sfx('pop')}else{L.combo=0;L.end-=3000;L.wrong.push(L.q.it);sfx('bad')}
setTimeout(()=>{if(L&&L.blitz&&Date.now()<L.end)blitzQ()},ok?250:900)}
function blitzEnd(){if(!L||!L.blitz||L.over)return;L.over=true;clearInterval(L.timer);const best=st.blitz||0,rec=L.score>best;if(rec)st.blitz=L.score;const xp=Math.min(20,Math.max(2,L.score));award(xp);
L.wrong.forEach(w=>{if(!st.mistakes.includes(w.de))st.mistakes.push(w.de)});save();sfx(rec?'done':'pop');
$('#ov').innerHTML=`<div class="stage"><div class="sum">${brezi(rec?'wow':'')}<h2>${rec?'Yeni rekor!':'Süre doldu!'}</h2><p>En uzun serin: ${L.maxc} · Rekorun: ${Math.max(best,L.score)}</p>
<div class="sumg"><div style="--sc:#ffc93c"><b>XP</b><div class="big">+${xp}</div></div><div style="--sc:#7fd69a"><b>Skor</b><div class="big">${L.score}</div></div><div style="--sc:#ff7b7f"><b>Hata</b><div class="big">${L.wrong.length}</div></div></div>
${L.wrong.length?`<p class="note" style="margin-top:10px">Yanlışların “Hatalarını tekrar et”e eklendi.</p>`:''}<div class="row2" style="justify-content:center;margin-top:14px"><button class="ghost" id="quit2">Kapat</button><button class="go" id="bagain">Tekrar oyna</button></div></div></div>`;
$('#bagain').onclick=()=>{closeLesson();blitzStart()}}
function pracStart(k){if(k==='blitz'){blitzStart();return}if(k==='coach'){coachStart();return}if(k==='story'){storyStart();return}if(k==='chat'){view='chat';render();scrollTo(0,0);return}if(k==='cards'){cardsStart();return}const Lr=learned();let items,only=null,n=10,title='Pratik';
if(k==='mistakes'){items=st.mistakes.map(d=>BYDE[d]).filter(Boolean);title='Hata tekrarı'}
else if(k==='due'){items=Lr.filter(i=>(st.items[i.de].due||'')<=today());title='Zamanı gelenler'}
else if(k==='weak'){items=Lr.slice().sort((a,b)=>(st.items[a.de].s||0)-(st.items[b.de].s||0)).slice(0,8);title='Zayıf kelimeler'}
else if(k==='listen'){items=Lr;only='listen';title='Dinleme pratiği'}
else if(k==='speak'){items=Lr;only='speak';n=6;title='Konuşma pratiği'}
else if(k==='legend'){const go=()=>startLesson({queue:buildQueue(Lr,12),legendary:true,title:'Efsane karışık test',restart:go});go();return}
if(!items.length)return;if(only==='speak')st.noSpeakUntil=0;startLesson({queue:buildQueue(items,Math.min(n,Math.max(5,items.length)),only),title,speakMode:only==='speak'})}

/* ---------- events ---------- */
document.addEventListener('keydown',e=>{if(L&&L.blitz&&!L.over&&/^[1-4]$/.test(e.key)){e.preventDefault();blitzPick(+e.key-1)}});
document.addEventListener('submit',e=>{if(e.target.id!=='bjoin')return;e.preventDefault();const n=($('#bname').value||'').trim().slice(0,24);if(!n){$('#bname').focus();return}st.board={on:true,name:n};save();board.rows=null;loadBoard(true);render()});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.say!=null){say(d.say);return}if(d.slow!=null){say(d.slow,true);return}
if(b.id==='quit'||b.id==='quit2'){closeLesson();return}
if(d.onb){st.level=d.onb;st.onboarded=true;save();$('#modal').hidden=true;render();return}
if(d.tab){view=d.tab;confirmReset=false;$('#modal').hidden=true;render();scrollTo(0,0);return}
if(d.level){st.level=d.level;note='';save();render();scrollTo(0,0);return}
if(d.start){const k=d.start.lastIndexOf(':');lessonStart(d.start.slice(0,k),+d.start.slice(k+1));return}
if(d.tip){openTip=openTip===d.tip?null:d.tip;render();return}
if(d.expand){expanded=expanded===d.expand?null:d.expand;render();return}
if(d.rem){st.remind.on=d.rem==='1';save();await applyRemind();render();return}
if(d.know!=null){cardAnswer(d.know==='1');return}
if(b.id==='flip'){cardFlip();return}
if(d.leg){legendStart(d.leg);return}if(d.skip){skipStart(d.skip);return}
if(d.bref){loadBoard(true);return}if(d.bleave){st.board.on=false;save();board.rows=null;if(SB&&USER)SB.from('board').delete().eq('user_id',USER.id).then(()=>{},()=>{});render();return}if(d.prac){pracStart(d.prac);return}if(d.coach){coachStart(d.coach);return}
if(d.update){if(d.update==='check'){upd.msg='Denetleniyor…';render();checkUpdate(true)}else location.href=APK_URL;return}if(d.goal){st.goal=+d.goal;save();render();return}if(d.rate){st.rate=+d.rate;save();render();say(LG.sample);return}if(d.voice){st.voice=d.voice;save();render();say(LG.sample);return}if(d.vact){const a=d.vact;AHV&&(a==='google'?AHV.getGoogleEngine():a==='install'?AHV.installData():AHV.openSettings()).catch(()=>toast('Telefon bu ayarı açamadı.'));return}
if(d.showtr){st.showTr=d.showtr==='1';save();render();return}
if(d.sfx){st.sfx=d.sfx==='1';save();render();if(st.sfx)sfx('ok');return}
if(d.sync){pull();return}
if(d.coursepick){coursePick();return}if(d.course){switchCourse(d.course);return}if(d.mclose){$('#modal').hidden=true;return}if(d.logout){if(d.logout==='1'){const b=e.target.closest('[data-logout]');b.dataset.logout='2';b.textContent='Eminim, çıkış yap';b.insertAdjacentHTML('afterend','<p class="note" style="margin-top:6px">İlerlemen hesabında kayıtlı. Çıkınca bu cihazdan silinir, başka biri kendi hesabıyla girebilir.</p>');return}if(SB)await SB.auth.signOut();USER=null;sync={state:'out',at:0,msg:''};const keep={rate:st.rate,voice:st.voice,sfx:st.sfx,autoSpeak:st.autoSpeak};st=Object.assign(migrate(null),keep);useCourse(st,COURSE);lsSet(KEY,JSON.stringify(st));rebuild();render();setTimeout(onboard,300);return}
if(d.keydel){lsSet('ah-key','');try{localStorage.removeItem('ah-key')}catch(x){}render();return}
if(d.keytest){const m=$('#keymsg');m.textContent='Deneniyor…';try{await ai('Antworte nur mit: ok',{max:5});m.textContent='Anahtar çalışıyor.'}catch(x){m.textContent=aiErr(x)}return}
if(d.reset){if(d.reset==='ask')confirmReset=true;else if(d.reset==='no')confirmReset=false;else{st=migrate({custom:st.custom,gen:st.gen,onboarded:true,level:st.level});confirmReset=false;save()}render();return}
if(d.scen!=null){chat={s:d.scen||null,lv:chatLv(),msgs:[],busy:false,err:''};render();if(d.scen)chatSend('');return}});
document.addEventListener('submit',async e=>{const f=e.target;e.preventDefault();
if(f.id==='addf'){const t=$('#topic').value.trim();if(!t)return;const u={id:st.level+'-c'+Date.now().toString(36),lv:st.level,t:t.slice(0,60)};st.custom.push(u);newTopic='';save();render();genUnit(u).then(ok=>{if(ok)render()});return}
if(f.id==='keyf'){const v=$('#akey').value.trim();if(!v)return;lsSet('ah-key',v);render();return}
if(f.id==='authf'){const kind=(e.submitter&&e.submitter.dataset.auth)||'in';const email=f.querySelector('#aemail').value.trim(),pass=f.querySelector('#apass').value;if(!email||!pass)return;authBusy=true;authMsg='';rerenderAuth();authMsg=await authDo(kind,email,pass);authBusy=false;if(!authMsg&&st.onboarded)$('#modal').hidden=true;rerenderAuth();if(!authMsg&&!$('#modal').hidden)onboardRefresh()}});
function rerenderAuth(){if(!$('#modal').hidden)onboardRefresh();else render()}
function onboardRefresh(){if(st.onboarded){$('#modal').hidden=true;render();return}const open=$('#modal details')&&$('#modal details').open;const em=$('#aemail')&&$('#aemail').value;$('#modal').hidden=true;onboard();const dd=$('#modal details');if(dd&&(open||authMsg||authBusy)){dd.open=true;if(em)$('#aemail').value=em}if(USER){$('#modal').querySelector('details')&&$('#modal').querySelector('details').remove()}}
document.addEventListener('change',async e=>{if(e.target.id==='remt'&&e.target.value){const [h,m]=e.target.value.split(':').map(Number);st.remind.h=h;st.remind.m=m;save();if(st.remind.on){await applyRemind();render()}}});
document.addEventListener('input',e=>{if(e.target.id==='wq'){wordQ=e.target.value;const p=e.target.selectionStart;render();const w=$('#wq');w.focus();w.setSelectionRange(p,p)}if(e.target.id==='topic')newTopic=e.target.value});
document.addEventListener('keydown',e=>{if(!L||L.story||L.cards||L.coach||L.blitz||$('#ov').hidden)return;if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&e.target.tagName!=='BUTTON'){const b=$('#chk')||$('#next');if(b&&!b.disabled){e.preventDefault();b.click()}}if(/^[1-4]$/.test(e.key)&&phase==='ask'){const o=document.querySelectorAll('[data-opt]')[+e.key-1];if(o)o.click()}});
const NAPP=NATIVE?plug('App'):null;if(NAPP)try{NAPP.addListener('backButton',()=>{if(!$('#modal').hidden&&st.onboarded)$('#modal').hidden=true;else if(!$('#ov').hidden)closeLesson();else if(view!=='learn'){view='learn';render()}else NAPP.exitApp()})}catch(e){}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!NATIVE)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(swapped)save();checkStreak();render();setTimeout(onboard,400);setTimeout(checkUpdate,1500);if(st.remind.on)applyRemind();
})();
